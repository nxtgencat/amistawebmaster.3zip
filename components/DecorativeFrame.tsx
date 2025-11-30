import Image from "next/image"

interface DecorativeFrameProps {
  src: string
  alt: string
  size?: number
  rotateRight?: boolean
}

export default function DecorativeFrame({ src, alt, rotateRight = true }: DecorativeFrameProps) {
  return (
    <div className="relative w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[360px] aspect-square">
      <Image src={src || "/placeholder.svg"} alt={alt} fill className="object-cover rounded-lg shadow-inner" />
      <div
        className={`absolute -inset-2 sm:-inset-3 ${rotateRight ? "rotate-3" : "-rotate-3"} border-2 border-[#4a1220] rounded-lg pointer-events-none`}
      />
      <div
        className={`absolute -inset-4 sm:-inset-6 ${rotateRight ? "rotate-6" : "-rotate-6"} border border-[#3b0b13] rounded-lg opacity-30 pointer-events-none`}
      />
    </div>
  )
}
