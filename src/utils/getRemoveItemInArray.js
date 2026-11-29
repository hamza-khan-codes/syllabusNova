const getRemoveItemInArray = (prevArray, removeItem) => { // its removes value in arr
    if (prevArray.includes(removeItem)) {
        let newArr = prevArray.filter(i => i !== removeItem);
        return newArr
    }
    return prevArray
}

const arr = [2,3,5,6]




export default getRemoveItemInArray