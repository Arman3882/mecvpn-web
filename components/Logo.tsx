import Image from "next/image";

export default function Logo() {
    return (
        <div className="h-20 w-20 flex items-center justify-center overflow-visible"> 
            <Image
                src="/mec-logo-transparent.png"
                alt="MEC VPN"
                width={150}
                height={150}
                className="w-32 h-32 object-contain scale-150 translate-y-8"
            />
        </div>
    );
}