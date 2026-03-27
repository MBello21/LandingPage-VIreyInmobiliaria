export const getData = async() =>{
    const response = await fetch ("http://localhost/virey/api.php?p=100")
    const text = await response.text();
    console.log(text)
    const data = JSON.parse(text)
    if (!response.ok){
        return data.error
    }
    return data
}