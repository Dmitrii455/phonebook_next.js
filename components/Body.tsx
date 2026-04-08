import { useState, useEffect } from 'react';
import Departments from './Departments';
import Cabinets from './Cabinets';


export default function Body(props:{visible: boolean}) {
    const apiUrl = process.env.NEXT_PUBLIC_PHONEBOOK_SERVER_URI;
    const [ArrayPhones, setDepartments] = useState<IArrayPhones[]>([]);
    const [filterArrayPhones, setFilterArrayPhones] = useState("all");

    interface IArrayPhones{
        Department:IDepartment
    }
    interface IDepartment{
        Id:string,
        DepId:number,
        DepName:string,
        Cabinets:[]
    }

    useEffect(() => {
        async function loadPhones() {
            const res = await fetch(`${apiUrl}`);
            const resJson = await res.json()

            setDepartments(resJson)
        }
        loadPhones()
    }, [apiUrl])

    const filteredArrayPhones = ArrayPhones.filter(item => {
        if(filterArrayPhones === "all") return true;
        return item.Department.Id === filterArrayPhones;
    })

    return (
        <div className="width-100pct background-color-f8f9fa">
            <div className='flex justify-content-space-between margin-top background-color-white'>
                <Departments Departments={ArrayPhones} filter={filterArrayPhones} updateFilter={setFilterArrayPhones}/>
                <div className='width-65pct flex flex-column'>
                    {filteredArrayPhones.map((depart) => {
                        return (
                            <div className='flex flex-column'  key={depart.Department.Id}>
                                <div className='font-size-large border-bottom-1px flex 
                                    flex align-items-center heigth-50px border-color-lightgray
                                    justify-content-center color-blue width-100pct'>
                                    {depart.Department.DepName}
                                </div>
                                <Cabinets Cabinets={depart.Department.Cabinets} />
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
}