import { get, post } from "../util/http"
const API = '/program'

export class ProgramService {
  private api:string
  constructor (api:string) {
    this.api = api
  }
  public async getAll ()  {
    const response = await get({api: `${this.api || API}/getAll`});
    return response;
  }
}

const programService = new ProgramService(API)
export default programService

