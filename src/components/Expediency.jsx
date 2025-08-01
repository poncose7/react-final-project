import ExpediencyCard from "./ExpediencyCard"
import icon_1 from "../assets/customer-icon.svg"
import icon_2 from "../assets/payment-icon.svg"
import icon_3 from "../assets/return-icon.svg"

export default function Expediency() {



    return <div className="py-[100px] px-[150px] bg-[#e0eff6]">
        <h1 className="text-center text-[64px] text-[#07848a]">Benefits for your expediency</h1>
        <div className="flex justify-between ">
            <ExpediencyCard  title={"Payment Method"} 
            description={"We offer flexible paymentoptions, to make easier."} 
            
            icon={icon_1} 
            />
            <ExpediencyCard  title={"Return policy"} 
            description={"You can return a product within 30 days."} 
            icon={icon_2} />
            <ExpediencyCard  title={"Customer Support"} 
            description={"Our customer support is 24/7."} 
            icon={icon_3} />
        </div>
    </div>


}


 //Expediency
