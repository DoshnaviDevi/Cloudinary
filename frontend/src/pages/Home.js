{/*import React, { useEffect, useState } from 'react';
import { Image } from 'cloudinary-react';

export default function Home() {
    const [imageIds, setImageIds] = useState();
    const loadImages = async () => {
        try {
            const res = await fetch('/api/images');
            const data = await res.json();
            setImageIds(data);
        } catch (err) {
            console.error(err);
        }
    };
    useEffect(() => {
        loadImages();
    }, []);
    return (
        <div>
            <h1 className="title">Cloudinary Gallery</h1>
            <div className="gallery">
                {imageIds &&
                    imageIds.map((imageId, index) => (
                        <Image
                            key={index}
                            cloudName={process.env.REACT_APP_CLOUDINARY_NAME}
                            publicId={imageId}
                            width="300"
                            crop="scale"
                        />
                    ))}
            </div>
        </div>
    );
}*/}
{/*import React, { useEffect, useState } from 'react';
import { Image } from 'cloudinary-react';

export default function Home() {

    const [imageIds, setImageIds] = useState([]);

    const loadImages = async () => {
        try {
            const res = await fetch('/api/images');
            const data = await res.json();

            setImageIds(data);
        } catch (err) {
            console.error('Error loading images:', err);
            setImageIds([]);
        }
    };

    useEffect(() => {
        loadImages();
    }, []);

    return (
        <div>
            <h1 className="title">Cloudinary Gallery</h1>

            <div className="gallery">
                {imageIds && imageIds.length > 0 ? (
                    imageIds.map((imageId, index) => (
                        <Image
                            key={index}
                            cloudName={process.env.REACT_APP_CLOUDINARY_NAME}
                            publicId={imageId}
                            width="300"
                            crop="scale"
                        />
                    ))
                ) : (
                    <p>No images found</p>
                )}
            </div>
        </div>
    );
}*/}
import React, { useEffect, useState } from 'react';
import { Image } from 'cloudinary-react';

export default function Home() {
    const [imageIds, setImageIds] = useState([]);

    const loadImages = async () => {
        try {
            const res = await fetch('/api/images');
            const data = await res.json();
            setImageIds(data);
        } catch (err) {
            console.error('Error loading images:', err);
            setImageIds([]);
        }
    };

    useEffect(() => {
        loadImages();
    }, []);

    return (
        <div>
            <h1 className="title">Cloudinary Gallery</h1>

            <div className="gallery">
                {imageIds.length > 0 ? (
                    imageIds.map((imageId, index) => (
                        <Image
                            key={index}
                            cloudName={process.env.REACT_APP_CLOUDINARY_NAME}
                            publicId={imageId}
                            width="300"
                            crop="scale"
                        />
                    ))
                ) : (
                    <p>No images found</p>
                )}
            </div>
        </div>
    );
}