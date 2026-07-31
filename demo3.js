const sum =(...num) => {
    const s = num.reduce((num,s)=>num+s);
    return s;
}
const add =(...num) => {
    let s=0;
    for (let i of num)
    {
        s+=i;
    }
    return s;
}
export { sum, add };