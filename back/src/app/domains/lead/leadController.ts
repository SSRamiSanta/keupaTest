// @import_dependencies
import { Request, Response } from 'express'

// @import_services
import { LeadService } from '@app/domains/lead/leadService'

// @import_models
import {  } from "@app/models"

// @import_utilities
import { responseUtility } from "@core/utilities/responseUtility"

// @import_types

class LeadController {
    
  private service = new LeadService()

  constructor () {}

  public saveLead= async(req: Request, res: Response) => {
    const { leadData } = req.body;
    const response = await this.service.saveLead(leadData)
    return responseUtility.build(res, response)
    }

  public test = async(req: Request, res: Response) => {
    const _params = req._data()
    const response = await this.service.test(_params)
    return responseUtility.build(res, response)
  }

  public adviserInfo = async(req: Request, res: Response) => {
    const _params = req._data()
    const response = await this.service.adviserInfo(_params)
    return responseUtility.build(res, response)
  }

  public upsert = async(req: Request, res: Response) => {
    const _params = req._data()
    const response = await this.service.upsert(_params)
    return responseUtility.build(res, response)
  }

  public list = async(req: Request, res: Response) => {
    const _params = req._data()
    const response = await this.service.list(_params)
    return responseUtility.build(res, response)
  }

  public get = async(req: Request, res: Response) => {
    const _params = req._data()
    const response = await this.service.get(_params)
    return responseUtility.build(res, response)
  }
  
  public external = async(req: Request, res: Response) => {
    const _params = req._data()
    const response = await this.service.external(_params)
    return responseUtility.build(res, response)
  }
}


export const leadController = new LeadController()
export { LeadController }