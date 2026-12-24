import { Fragment } from 'react'

const items = [
  '24 DIC',
  'FINCA LA MARIANA',
  'FULL CACHENGUE',
  'HELLO NAVIDAD',
  'TOKYO PRODUCCIONES',
]

function Group({ hidden = false }) {
  return (
    <div className="flex gap-8 pr-8 items-center" aria-hidden={hidden || undefined}>
      {items.map((text, i) => (
        <Fragment key={text + '-' + i}>
          <span>{text}</span>
          <span className="text-white">*</span>
        </Fragment>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <>
      <div className="candy-cane-strip" aria-hidden="true" />

      <div className="bg-primary overflow-hidden">
        <div className="animate-marquee flex w-max font-display font-extrabold text-[15px] tracking-widest text-white py-3 whitespace-nowrap">
          <Group />
          <Group hidden />
        </div>
      </div>

      <div className="candy-cane-strip" aria-hidden="true" />
    </>
  )
}