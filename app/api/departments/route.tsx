import { NextResponse } from 'next/server'
import { pool } from '@/lib/db'

export async function GET(request: Request) {
    try {
        const connect = await pool.connect()
            .then(() => console.log('PostgreSQL connected sucsessfully'))
            .catch(err => {
                console.log('PostgreSQL connected error')
                console.log(err.message);
                console.log(Buffer.from(err.message, 'latin1').toString('utf8'));
            });
        const result = await pool.query(`
            with w_cab_distinct as (
        select distinct on (c."Id") c."Id" from "Cabinets" c 
            left join "Phones" p on p."CabinetId" = c."Id" 
            where p."InternalNumber" is not null or p."CityNumber" is not null or p."MobileNumber" is not null	
        ),
        w_abonents as (select a."PhoneId" , json_build_object(
			'Name', a."Name",
			'SubName', a."SubName" 
			) as abonents
			from "Abonents" a
			order by a."SortingIndex" ,a."Name" 
		),
        w_phones as (select p."CabinetId", json_build_object(
			'Id', gen_random_uuid(),
			'InternalNumber', p."InternalNumber" ,
		    'CityNumber', p."CityNumber" ,
		    'MobileNumber', p."MobileNumber",
		    'SortIndex', p."SortingIndex",
		    'Abonents',(
		    	select json_agg(a.abonents )
		    	from w_abonents a where a."PhoneId" = p."Id"
		    	)
		    ) as phones
			from "Phones" p
			where p."InternalNumber" is not null or p."CityNumber" is not null or p."MobileNumber" is not null
			group by p."InternalNumber" ,p."CityNumber", p."Id" , p."MobileNumber" , p."SortingIndex"
            order by p."InternalNumber"
        ),
        w_cabinets as (select d."Id", d."Name", json_build_object(
            'Id', gen_random_uuid(),
            'CabId', c."Id",
            'CabName', c."Name",
            'SortIndex', c."SortingIndex",
            'Phones', (
            select json_agg(ph.phones)
                from w_phones ph  where ph."CabinetId" = c."Id"
            )
            ) as cabinets
            from "Cabinets" c
                join w_cab_distinct wcd on wcd."Id" = c."Id"  
                left join "Departments" d on d."Id" = c."DepartmentId" 
            order by d."Name", c."SortingIndex", c."Name" 
        )
        select json_build_object(
            'Id', gen_random_uuid(),
            'DepId', d."Id",
            'DepName', d."Name",
            'Cabinets', (
            select json_agg(cb.cabinets)
                from w_cabinets cb  where cb."Id" = d."Id"
            )
        ) as "Department"
        from "Departments" d
        order by d."Name" asc
        `)
        return NextResponse.json(result.rows,{headers :{'Access-Control-Allow-Origin': '*'}}) //headers :{'Access-Control-Allow-Origin': '*' - отключение cors блокировки (междоменные запросы)
    }
    catch (error) {
    console.error('Error fetching departmes:', error);
    return new Response(JSON.stringify({ error: 'Failed to fetch users' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      },
    });
  }

}