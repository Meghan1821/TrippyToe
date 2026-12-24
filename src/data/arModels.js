/**
 * Places with a realistic 3D model. Only these get a "View in AR" button.
 * Files live in public/models. Every licence here requires the credit to stay visible:
 * it is shown in the AR view's details and on /photo-credits.html.
 */
const CC_BY = { name: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' };

const arModels = {
  'taj-mahal-monument': {
    file: 'taj-mahal-monument.glb',
    title: "TAJ MAHAL",
    author: "THE CUBE GUY",
    url: 'https://sketchfab.com/3d-models/none-c8eb2e89098746898b94f0b556ecdefe',
    licence: CC_BY,
  },
  'eiffel-tower': {
    file: 'eiffel-tower.glb',
    title: "( FREE ) La tour Eiffel",
    author: "SDC PERFORMANCE",
    url: 'https://sketchfab.com/3d-models/none-8553f94d06e24cb4b0fde1080f281674',
    licence: CC_BY,
  },
  'notre-dame': {
    file: 'notre-dame.glb',
    title: "NOTRE DAME DE PARIS",
    author: "Luis Alberto Galdames Márquez, after a model by Chigirinsky",
    url: 'https://sketchfab.com/3d-models/none-88eb6d9d68774fed8c1310b6a5fc283a',
    licence: CC_BY,
  },
  'arc-de-triomphe': {
    file: 'arc-de-triomphe.glb',
    title: "Arc de Triomphe, Paris (with texture)",
    author: "HoangHiepVu",
    url: 'https://sketchfab.com/3d-models/none-f5096afb1a3345e2bf1a82231d9f89c4',
    licence: CC_BY,
  },
  'statue-of-liberty': {
    file: 'statue-of-liberty.glb',
    title: "Statue Of Liberty",
    author: "Gravity Jack",
    url: 'https://sketchfab.com/3d-models/none-84094e8d5e724b5c882cf576ca12e44e',
    licence: CC_BY,
  },
  'pyramids-giza': {
    file: 'pyramids-giza.glb',
    title: "The Great Pyramid of Giza",
    author: "ianicolo",
    url: 'https://sketchfab.com/3d-models/none-4a251113722f4d969b6cf2ca5f35c502',
    licence: CC_BY,
  },
  'hagia-sophia': {
    file: 'hagia-sophia.glb',
    title: "Hagia Sophia (Ayasofya-i Kebir Camii) 3D Model",
    author: "mikaillbayramm18",
    url: 'https://sketchfab.com/3d-models/none-04b270ff57b34b10a787eadb7081366e',
    licence: CC_BY,
  },
  'qutub-minar': {
    file: 'qutub-minar.glb',
    title: "Qutub minar",
    author: "kadamom313",
    url: 'https://sketchfab.com/3d-models/none-6cc3db90b7464ba7b4627fcd19f78feb',
    licence: CC_BY,
  },
  'burj-khalifa': {
    file: 'burj-khalifa.glb',
    title: "( FREE ) Burj Khalifa Dubai",
    author: "SDC PERFORMANCE™️",
    url: 'https://sketchfab.com/3d-models/none-c1d6f5884c9c4a56b8d8f9c5555f1902',
    licence: CC_BY,
  },
  'tokyo-skytree': {
    file: 'tokyo-skytree.glb',
    title: "Tokyo Skytree",
    author: "Void",
    url: 'https://sketchfab.com/3d-models/none-51eb94d46e0045d294eaa0f4add20ba6',
    licence: CC_BY,
  },
  'sagrada-familia': {
    file: 'sagrada-familia.glb',
    title: "Sagrada Familia",
    author: "Roberto Domínguez",
    url: 'https://sketchfab.com/3d-models/none-a53f0cde8a774dcd8e85831218e14e3a',
    licence: CC_BY,
  },
  'christ-redeemer': {
    file: 'christ-redeemer.glb',
    title: "Christ the Redeemer",
    author: "McKinneyPublicLibary",
    url: 'https://sketchfab.com/3d-models/none-d76206f318d14425ad12c18bf0d02ccc',
    licence: CC_BY,
  },
  'easter-island': {
    file: 'easter-island.glb',
    title: "Moai Statue",
    author: "spectre3d",
    url: 'https://sketchfab.com/3d-models/none-7eb3505d8fa249f589bc63174c09a738',
    licence: CC_BY,
  },
  'sydney-opera-house': {
    file: 'sydney-opera-house.glb',
    title: "Sydney Opera House",
    author: "Nick Reinhardt",
    url: 'https://sketchfab.com/3d-models/none-317b2d540f0a4f7e8d87dd3b0372712d',
    licence: CC_BY,
  },
};

// The catalogue lists the Giza pyramids under two trips
arModels['great-pyramids'] = arModels['pyramids-giza'];

export const findArModel = (placeId) => arModels[placeId] || null;
