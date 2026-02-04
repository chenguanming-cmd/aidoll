import { computed, CSSProperties } from 'vue';

import { IProps } from './P_19_C_2_inside_Obj';



/**

 * Generates a URL for a QR code image using an external API.

 * In a real-world application, this might use a client-side library

 * like 'qrcode' to generate a data URL.

 * @param url The URL to encode.

 * @returns The source URL for the QR code image.

 */

export function generateQRCodeSrc(url: string): string {

  if (!url) return '';

  // Using an external API for simplicity, as per analysis.

  const encodedUrl = encodeURIComponent(url);

  return `https://api.qrserver.com/v1/create-qr-code/?size=130x130&data=${encodedUrl}`;

}



export function useImage(props: IProps) {

    const imageStyle = computed((): CSSProperties => ({

        objectFit: props.fit || 'cover', // Default to cover if not specified

    }));



    return {

        imageStyle

    };

}