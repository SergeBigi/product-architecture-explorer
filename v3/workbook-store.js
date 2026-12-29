// Store one selection per project directory. A normal upload supplies no file
// handle. In that case the saved rows and links still survive a page reload.
const workbookStore = (() => {
  const key = 'product-explorer:v1:' + new URL('./', location.href).href
  const store = 'selections'
  let queue = Promise.resolve()

  function database(action, value) {
    return new Promise((resolve, reject) => {
      const open = indexedDB.open('product-architecture-explorer', 1)
      open.onupgradeneeded = () => open.result.createObjectStore(store)
      open.onerror = () => reject(open.error)
      open.onblocked = () => reject(new Error('Storage busy'))
      open.onsuccess = () => {
        const db = open.result
        try {
          const transaction = db.transaction(store, action === 'get' ? 'readonly' : 'readwrite')
          const records = transaction.objectStore(store)
          const operation = action === 'put' ? records.put(value, key) : records[action](key)
          transaction.oncomplete = () => resolve(operation.result)
          transaction.onabort = () => reject(transaction.error)
        } catch (error) {
          reject(error)
        } finally {
          db.close()
        }
      }
    })
  }

  // This fallback also works if a browser allows Web Storage for file: URLs
  // but refuses IndexedDB or cloning of native file handles.
  const stores = ['localStorage', 'sessionStorage']
  function clearFallback() {
    for (const storage of stores) {
      try { window[storage].removeItem(key) } catch {}
    }
  }

  async function read() {
    const choices = []
    try { choices.push(await database('get')) } catch {}
    for (const storage of stores) {
      try { choices.push(JSON.parse(window[storage].getItem(key))) } catch {}
    }
    return choices.filter(record => record?.key === key && Number.isFinite(record.savedAt))
      .sort((a,b) => b.savedAt - a.savedAt)[0]
  }

  async function write(record) {
    if (!record) {
      clearFallback()
      try { await database('delete') } catch {}
      return !(await read())
    }
    const { handle, ...snapshot } = record
    if (handle) {
      try {
        await database('put', record)
        clearFallback()
        return 'handle'
      } catch {}
    }
    try {
      await database('put', snapshot)
      clearFallback()
      return 'snapshot'
    } catch {}
    for (const storage of stores) {
      try {
        window[storage].setItem(key, JSON.stringify(snapshot))
        return storage === 'localStorage' ? 'snapshot' : 'session'
      } catch {}
    }
    return 'none'
  }

  function save(record) {
    const entry = record && { ...record, key, savedAt: Date.now() }
    // Never let an earlier background refresh overwrite a later choice.
    queue = queue.then(() => write(entry), () => write(entry))
    return queue
  }

  return { read, save }
})()

