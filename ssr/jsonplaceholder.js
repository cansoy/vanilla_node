const URL = "https://jsonplaceholder.typicode.com"

/*
    /users
    /todos
    /photos
    /albums
    /comments
    /posts
*/

const getJsonData = async (route) => {
    const response = await fetch(`${URL}/${route}`)
    if (!response.ok)
        throw new Error(`HTTP Error: ${response.status}`)

    const data = await response.json()
    return data
}

module.exports = {
    getJsonData
}
