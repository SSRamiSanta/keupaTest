// @import_dependencies

// @import_services

// @import_models
import { Program } from "@app/models"

// @import_utilities
import { responseUtility } from "@core/utilities/responseUtility"
import moment from "moment";

// @import_types


class ProgramService {
  
  
  constructor () {}

  public async getAll (_params) {
    try{
    const programs = await Program.find()
      console.log('saveProgram', _params)
      return responseUtility.success({
        programs
      })
    } catch (error) {
      console.log('error', error)
    }
  }
}



export const programService = new ProgramService()
export { ProgramService }