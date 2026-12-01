export async function get_plants () {
    try {
        let resp = await fetch('./data/plants.json')
        if(!resp.ok) {
            throw new Error("There is an error!");
        }
        return resp.json()
    }
    catch(error) {
        console.error("error : ",error);
    }
}