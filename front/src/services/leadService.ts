import { get, post } from "../util/http";
const API = "/lead";
export class LeadService {
  private api: string;
  constructor(api: string) {
    this.api = api;
  }
  public async get({ _id }: { _id: string }) {
    const response = await get({ api: `${this.api || API}/get/${_id}` });
    return response;
  }
  public async save({ leadData }: { leadData: string }) {
    const response = await post({
      api: `${this.api || API}/save`,
      options: {
        data: { leadData: leadData },
      },
    });
    return response;
  }
}

const leadService = new LeadService(API);
export default leadService;
