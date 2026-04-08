
interface IArrayPhones {
    Department: {
        Id: string,
        DepId: number,
        DepName: string,
        Cabinets: []
    }
}

export default function Departments(props: { Departments: IArrayPhones[], filter: string, updateFilter: Function }) {

    const departmentClick = (e: React.MouseEvent<HTMLDivElement>) => {
        props.updateFilter(e.currentTarget.dataset.key);
        window.scrollTo({ top: 0, left: 0 });

    };

    if (!props.Departments) return null
    return (
        <div className='width-30pct  flex flex-column'>
            <div className={['padding-left', 'font-size-large', 'margin-top',
                'border-bottom-1px', 'cursor-pointer', 'flex', 'align-items-center',
                'heigth-50px', props.filter === 'all' && 'div-button-select', props.filter !== 'all' && 'div-button'].join(' ')}
                data-key='all' onClick={departmentClick}>Все отделения</div>
            {props.Departments.map((depart, index) => {
                return (
                    <div className={['padding-left', 'font-size-large', 'margin-top',
                        'border-bottom-1px', 'cursor-pointer', 'flex', 'align-items-center',
                        'heigth-50px', props.filter === depart.Department.Id && 'div-button-select', props.filter !== depart.Department.Id && 'div-button'].join(' ')} data-key={depart.Department.Id} key={depart.Department.Id} onClick={departmentClick}>{depart.Department.DepName}</div>
                )
            })}
        </div>
    )
}