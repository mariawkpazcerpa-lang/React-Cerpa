const IMGBB_API_KEY = "3abadeff60ab743257bd80aa94579252";
const ENDPOINT = "https://api.imgbb.com/1/upload";

export const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    try{
        const response = await fetch(`${ENDPOINT}?key=${IMGBB_API_KEY}`,{
            method: "POST",
            body: formData,
        });

        const data = await response.json();

        if(!data.success){
            throw new Error("Error al subir imagen");
        }

        return data.data.url;
    } catch (error){
        console.error("ImgBB API Error:", error);
        throw error;
    }
};