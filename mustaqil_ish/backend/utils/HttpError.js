// Status kodi bilan xato. Service ichida throw qilinadi,
// server.js dagi xato middleware'i uni JSON qilib qaytaradi.
class HttpError extends Error {
   constructor(status, message) {
      super(message)
      this.status = status
   }
}

export default HttpError
