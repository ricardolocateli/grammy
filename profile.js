// Perfil publico do participante: foto, nome e frase (colecao "people" no Firestore).
export const NAME_MAX=40,BIO_MAX=100;
const PHOTO_SIZE=240,PHOTO_MAX=40000; // PHOTO_MAX precisa bater com firestore.rules.
const PHOTO_PATTERN=/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/;

const text=(value,max)=>typeof value==='string'?value.trim().replace(/\s+/g,' ').slice(0,max):'';

// Os dados vem de outros usuarios: so aceita o formato esperado.
export function cleanPerson(data){
  const photo=data?.photo;
  return {
    name:text(data?.name,NAME_MAX),
    bio:text(data?.bio,BIO_MAX),
    photo:typeof photo==='string'&&photo.length<=PHOTO_MAX&&PHOTO_PATTERN.test(photo)?photo:''
  };
}

// Corta no centro, reduz e regrava em JPEG. Regravar tambem apaga a localizacao guardada na foto original.
export async function readPhoto(file){
  const bitmap=await createImageBitmap(file,{imageOrientation:'from-image'});
  try{
    const side=Math.min(bitmap.width,bitmap.height),canvas=document.createElement('canvas');
    canvas.width=canvas.height=PHOTO_SIZE;
    const context=canvas.getContext('2d');
    context.fillStyle='#271934';
    context.fillRect(0,0,PHOTO_SIZE,PHOTO_SIZE);
    context.imageSmoothingQuality='high';
    context.drawImage(bitmap,(bitmap.width-side)/2,(bitmap.height-side)/2,side,side,0,0,PHOTO_SIZE,PHOTO_SIZE);
    for(let quality=.85;quality>.2;quality-=.15){
      const photo=canvas.toDataURL('image/jpeg',quality);
      if(photo.length<=PHOTO_MAX)return photo;
    }
    throw new Error('photo too large');
  }finally{
    bitmap.close();
  }
}
