export const getFileExtension = (fileName: string): string => {
    const regex = new RegExp('.([^.]+)$')
    const match: string[] = regex.exec(fileName) || undefined
    
    return  match?.[1]
}