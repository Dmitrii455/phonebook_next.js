import Phones from "./Phones"

interface ICabinets{
    Id:string,
    CabId:number,
    CabName:string,
    SrtIndex:number,
    Phones:[]
}

export default function Cabinets(props:{ Cabinets:ICabinets[]}) {
    if(!props.Cabinets) return null
    return (
        <>{
            props.Cabinets.map((cabinet, index) => {
                return (
                    <div className='flex flex-row width-100pct ' key={cabinet.Id}>
                        <div className='width-10pct flex align-items-center justify-content-center heigth-100pct text-perenos border-bottom-01px border-color-lightgray'>
                            {cabinet.CabName}
                        </div>
                        <Phones Phones={cabinet.Phones} />
                    </div>
                )
            })
        }
        </>
    )
}