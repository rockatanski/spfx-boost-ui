export const getSpErrorMessage = (error: {
    isHttpRequestError: boolean
    message: string
}): string => {

    if (error.isHttpRequestError && error.message) {
        const firstIndex = error.message.indexOf('{')
        const lastIndex = error.message.lastIndexOf('}')
        const spError = JSON.parse(error.message.slice(firstIndex, lastIndex + 1))
        return spError?.['odata.error']?.message?.value
    }

    return error?.message ?? ''
}