import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";


/** API Class.
 *
 * Static class tying together methods used to get/send to to the API.
 * There shouldn't be any frontend-specific stuff here, and there shouldn't
 * be any API-aware stuff elsewhere in the frontend.
 *
 */

class JoblyApi {
  // the token for interactive with the API will be stored here.
  static token;

  static async request(endpoint, data = {}, method = "get") {
    console.debug("API Call:", endpoint, data, method);

    //there are multiple ways to pass an authorization token, this is how you pass it in the header.
    //this has been provided to show you another way to pass the token. you are only expected to read this code for this project.
    const url = `${BASE_URL}/${endpoint}`;
    const headers = { Authorization: `Bearer ${JoblyApi.token}` };
    const params = (method === "get")
        ? data
        : {};

    try {
      return (await axios({ url, method, data, params, headers })).data;
    } catch (err) {
      console.error("API Error:", err.response);
      let message = err.response.data.error.message;
      throw Array.isArray(message) ? message : [message];
    }
  }

  // Individual API routes

  /** Get details on a company by handle. */

  static async getCompany(handle) {
    let res = await this.request(`companies/${handle}`);
    return res.company;
  }
/** Get details on companies with filters that will be built into the query string.
 * allowed filters are minEmployees, maxEmployees, nameLike
 */
  static async getCompanies(filters = {}) {
    let res=await this.request(`companies`, filters);
    return res.companies;

  }

   /** Post request to create a new company with provided data */
  static async createCompany(data){
    let res= await this.request(`companies`, data, "post");
    return res.company;
  }

  /** Patch request to update a company with provided data */
  static async updateCompany(handle, data) {
    const res = await this.request(`companies/${handle}`, data, "patch");
    return res.company;
  }

/** Delete request to delete a company with provided handle */
  static async deleteCompany(handle) {
    const res = await this.request(`companies/${handle}`, {}, "delete");
    return res.deleted;
  }
/** Get details on companies with filters that will be built into the query string.
 * allowed filters are minSalary, hasEquity , and title.
 */
  static async getJobs(filters = {}) {
    let res=await this.request(`jobs`, filters);
    return res.jobs;
  }
/** Get details on a job by id. */
  static async getJob(id) {
    let res=await this.request(`jobs/${id}`);
    return res.job;
  }
/** Post request to create a new job with provided data */
  static async createJob(data){
    let res=await this.request(`jobs`, data, "post");
    return res.job;
  }
/** Patch request to update a job with provided data */
  static async updateJob(id, data){
    let res=await this.request(`jobs/${id}`, data, "patch");
    return res.job;
  }
/** Delete request to delete a company with provided id */
  static async deleteJob(id){
    let res=await this.request(`jobs/${id}`, {}, "delete");
    return res.deleted;
  }
/** Login user with provided data */
  static async login(data) {
    let res = await this.request(`auth/token`, data, "post");
    return res.token;
  }
/** Signup/register new user with provided data */
  static async signup(data) {
    let res = await this.request(`auth/register`, data, "post");
    return res.token;
  }
/** Get details on a user by username. */
  static async getUser(username) {
    let res = await this.request(`users/${username}`);
    return res.user;              
  }

  /** Patch request to update a user with provided data */
  static async updateUser(username, data) {
    let res = await this.request(`users/${username}`, data, "patch");
    return res.user;
  }

  static async applyToJob(username, jobId) {
  const res = await this.request(`users/${username}/jobs/${jobId}`, {}, "post");
  return res.applied; // jobId
}


  // obviously, you'll add a lot here ...
}

// for now, put token ("testuser" / "password" on class)
// JoblyApi.token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZ" +
//     "SI6InRlc3R1c2VyIiwiaXNBZG1pbiI6ZmFsc2UsImlhdCI6MTU5ODE1OTI1OX0." +
//     "FtrMwBQwe6Ue-glIFgz_Nf8XxRT2YecFCiSpYL0fCXc";

export default JoblyApi;
