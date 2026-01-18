import { MOC } from '@app/constants/mockSubject';
import { BaseRecord, DataProvider, GetListParams, GetListResponse } from '@refinedev/core';

export const dataProvider: DataProvider = {
    getList: async<TData extends BaseRecord = BaseRecord>({ resource}: 
        GetListParams): Promise<GetListResponse<TData>> => {
        if(resource !== 'subjects' )  return {data: [] as TData[], total:0}
        
    return {
        data: MOC as unknown as TData [],
        total: MOC.length,
    }
  
},
  getOne: async() => {throw new Error ('This funcion is not in mock')},
    create: async() => {throw new Error ('This funcion is not in mock')},
      update: async() => {throw new Error ('This funcion is not in mock')},
        deleteOne: async() => {throw new Error ('This funcion is not in mock')},
  
 getApiUrl: ()=> ''
}