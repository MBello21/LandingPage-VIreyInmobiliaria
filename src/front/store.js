export const initialStore = () =>{
    return {
        destacados:[]
    }
}

export default function storeReducer(store, action ={}){
    switch(action.type){
        case 'set_destacados':
            return{
                ...store,
                destacados: action.payload
            }
        default:
            throw Error('Unknow action.')
    }
}