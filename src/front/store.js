export const initialStore = () =>{
    return {
        house: ''
    }
}

export default function storeReducer(store, action ={}){
    switch(action.type){
        case 'set_house':
            return{
                ...store,
                house: action.payload
            }
        default:
            throw Error('Unknow action.')
    }
}