class ApiHelper {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   */
  constructor(request) {
    this.request = request;
  }

  buildUniqueUserPayload() {
    const uniqueId = `${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    return {
      name: `QA_User_${uniqueId}`,
      email: `qa.auto.${uniqueId}@example.com`,
      password: 'Password@123',
      title: 'Mr',
      birth_date: '15',
      birth_month: 'June',
      birth_year: '1998',
      firstname: 'Madhu',
      lastname: 'QA',
      company: 'Test Automation Lab',
      address1: '101 Tech Park Road',
      address2: 'Suite 400',
      country: 'India',
      zipcode: '500081',
      state: 'Telangana',
      city: 'Hyderabad',
      mobile_number: '9876543210',
    };
  }

  async createUserAccount(userPayload) {
    const response = await this.request.post('/api/createAccount', {
      form: userPayload,
    });
    const body = await response.json();
    return { httpStatus: response.status(), body };
  }

  async getUserDetailByEmail(email) {
    const response = await this.request.get('/api/getUserDetailByEmail', {
      params: { email },
    });
    const body = await response.json();
    return { httpStatus: response.status(), body };
  }

  async updateUserAccount(userPayload) {
    const response = await this.request.put('/api/updateAccount', {
      form: userPayload,
    });
    const body = await response.json();
    return { httpStatus: response.status(), body };
  }

  async verifyLogin(email, password) {
    const response = await this.request.post('/api/verifyLogin', {
      form: { email, password },
    });
    const body = await response.json();
    return { httpStatus: response.status(), body };
  }

  async deleteUserAccount(email, password) {
    const response = await this.request.delete('/api/deleteAccount', {
      form: { email, password },
    });
    const body = await response.json();
    return { httpStatus: response.status(), body };
  }
}

module.exports = { ApiHelper };