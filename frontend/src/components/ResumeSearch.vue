<template>
    <div>
        <Button type="default" @click="goBack" style="margin-bottom: 16px;">
            ← Back
        </Button>
        <h2>Search Resumes</h2>
        <Form inline :label-width="80">
            <FormItem label="Search By">
                <Select v-model="searchType" placeholder="Choose field" @on-change="handleSearchTypeChange">
                    <Option value="email">Email</Option>
                    <Option value="phone_number">Phone Number</Option>
                </Select>
            </FormItem>

            <FormItem label="Value">
                <Input v-model="searchValue" placeholder="Enter email or phone number" style="width: 200px;" />
            </FormItem>

            <FormItem>
                <Button type="primary" @click="searchResume">Search</Button>
            </FormItem>
        </Form>

        <Table v-if="resumeList.length" :columns="columns" :data="resumeList" border>

        </Table>
        <div v-else>No Data</div>
    </div>
</template>

<script>
import axios from 'axios';

export default {
    data() {
        return {
            searchType: '',
            searchValue: '',
            resumeList: [],
            columns: [
                { title: 'ID', key: 'id' },
                { title: 'Name', key: 'name' },
                { title: 'Last Name', key: 'last_name' },
                { title: 'Email', key: 'email' },
                { title: 'Phone', key: 'phone_number' },
                { title: 'Position', key: 'position' },
                { title: 'Interview Date', key: 'preferred_interview_date' },
                { title: 'Joining Date', key: 'joining_date' },
                { title: 'About', key: 'about' }
            ]
        };
    },
    methods: {
        handleSearchTypeChange() {
  this.searchValue = '';
},
  async searchResume() {
    if (!this.searchType || !this.searchValue) {
      this.$Message.warning('Please select search type and enter a value');
      return;
    }

    // Email validation
    if (this.searchType === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.searchValue)) {
        this.$Message.error('Please enter a valid email address');
        return;
      }
    }

    // Phone number validation
    if (this.searchType === 'phone_number') {
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(this.searchValue)) {
        this.$Message.error('Phone number must be exactly 10 digits');
        return;
      }
    }

    // If validation passed, proceed to API
    try {
      const response = await axios.get(`http://localhost:3000/api/resume/search`, {
        params: {
          type: this.searchType,
          value: this.searchValue
        }
      });
      this.resumeList = response.data;
    } catch (error) {
      console.error(error);
      this.$Message.error('Failed to fetch data');
    }
  },

  goBack() {
    this.$router.push({ name: 'Home' });
  }
}

};
</script>