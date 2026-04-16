interface IPhones {
    Id: string,
    InternalNumber: string,
    CityNumber: string,
    MobileNumber: string,
    SortIndex: number
    Abonents: { Name: string, SubName: string }[]
}

export default function Phones(props: { Phones: IPhones[] }) {
    if (!props.Phones) return null
    return (
        <div className='width-100pct flex flex-column '>
            {props.Phones.map((phones, index) => {
                if (!phones.Abonents) return null
                return (
                    <div className='flex' key={phones.Id}>
                        <div className='width-100pct flex-column' key={index}>

                            {
                                phones.Abonents.map((abonent, index) => {
                                    return (
                                        <div className='flex-column width-100pct align-items-center padding-left heigth-50px border-bottom-01px border-color-lightgray' key={index}> {abonent.Name}<br />{abonent.SubName}</div>
                                    )
                                })
                            }
                        </div>
                        <div className='width-20pct flex align-items-center justify-content-center border-bottom-01px border-color-lightgray'> {phones.InternalNumber}</div>
                        <div className='width-20pct flex align-items-center justify-content-center flex-column border-bottom-01px border-color-lightgray'>
                            <div className='flex align-items-center justify-content-center '> {phones.CityNumber}</div>
                            <div className='flex align-items-center justify-content-center '>{phones.MobileNumber}</div>
                        </div>


                    </div>
                )
            })}
        </div>
    )
}
