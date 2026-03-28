export const getData = async(dispatch) =>{
    const response = await fetch ("http://localhost/virey/api.php?")
    const text = await response.text();
    console.log(text)
    const data = JSON.parse(text)
    if (!response.ok){
        dispatch({type:'set_destacados', payload:[]})
        return data.error
    }
    dispatch({type:'set_destacados', payload:data.destacados})
    return data
}