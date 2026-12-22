export const readFileAsync = (file: Blob | File): Promise<ArrayBuffer> => {
  
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = () => {
      resolve(reader.result as ArrayBuffer)
    }

    // Make sure to handle error states
    reader.onerror = () => {
      reject(reader.error) 
    }

    reader.readAsArrayBuffer(file)
  })

}