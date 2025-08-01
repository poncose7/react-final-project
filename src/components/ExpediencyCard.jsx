export default function ExpediencyCard({title,description,icon}){

    return(

        <div className="text-center">
        
        <div className="size-[108px] flex items-center">
        <img src={icon} alt="icon" />
        </div>
        <h3 className="py-42px">{title}</h3>
        <p>{description}</p>
        </div>
    )

}