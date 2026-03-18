export const setCookie = (name , value , days) =>{
    const date = new Date();
    date.setTime(date.getTime() + days * 24 *60 * 60 * 1000);
    document.cookie = `${name}=${value};expires=${date.toUTCString()}`;
}

export const getCookie = (name)=>{
    var cookies = document.cookie.split(";");
    for(let cookie of cookies){
        const [key , value] = cookie.trim(). split("=");
        if(key === name){
            return value;
        }
    }
    return null;
}
export const deleteCookie = (name)=>{
    console.log("called");
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;`;
}