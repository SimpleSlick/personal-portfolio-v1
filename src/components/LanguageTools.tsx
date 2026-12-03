import { languages, tools, practice } from "../assets/asset";

type ToolItem = {
    name: string;
    src: string;
}

const LanguageTools = () => {
    const IconRow = ({items}: {items: ToolItem[]}) =>{
        return(
        <div className="flex flex-wrap gap-5">
            {items.map((item) =>(
                <div key={item.name} className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 transition hover:scale-110 hover:border-zinc-500 hover:bg-zinc-600">
                    <img src={item.src} alt="" className="h-9 w-9 rounded-lg object-contain" loading="lazy"/>
                </div>
            ))}
        </div>
        )
    };

  return (
    <section className="w-full border border-white-bg-transparent p-5">
        <h2 className="mb-5 font-semibold text-base text-white">Languages and Tools known</h2>

        <p className="mb-3 text-xs tracking-widest text-zinc-400 uppercase">Languages</p>
        <IconRow items={languages}/>

        <div className="my-5 h-px bg-zinc-700"/>

        <p className="mb-3 text-xs tracking-widest text-zinc-500 uppercase">Tools</p>
        <IconRow items={tools} />

        <div className="my-5 h-px bg-zinc-700"/>

        <p className="mb-3 text-xs tracking-widest text-zinc-500 uppercase">Learning & Practice</p>

        <IconRow items={practice} />
    </section>
  )
}

export default LanguageTools