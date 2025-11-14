const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

 export async  function fetchHistory(){
    try{
        if(!baseUrl) throw new Error("BASE_URL is not defined");
        const response = await fetch(`${baseUrl}sensor-data`);
        if(!response.ok){
            throw new Error ("Something went wrong: " + response.statusText);
        }
        const result = await response.json();
        console.log('Fetched all records:', result);
        return result;
    } catch (error){
        console.error("Fetch error:", error);
        throw new Error("Failed to fetch records: "+ (error as Error).message);
    }

 }

