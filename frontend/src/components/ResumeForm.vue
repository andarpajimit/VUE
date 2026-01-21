<template>
    <div>
      <Form
        ref="resumeForm"
        :model="form"
        :rules="rules"
        @submit.native.prevent="handleSubmit"
      >
        <Button type="default" @click="goBack" style="margin-bottom: 16px;">← Back</Button>
  
        <FormItem label="Name" prop="name">
          <Input v-model="form.name" placeholder="Enter your name" style="width: 100%;" clearable />
        </FormItem>
  
        <FormItem label="Last Name" prop="lastName">
          <Input v-model="form.lastName" placeholder="Enter your Last Name" style="width: 100%;" clearable />
        </FormItem>
  
        <FormItem label="Email" prop="email">
          <Input v-model="form.email" placeholder="Enter your Email Id" clearable />
        </FormItem>
  
        <FormItem label="Phone Number" prop="phoneNumber">
          <Input v-model="form.phoneNumber" placeholder="Enter your Phone Number" clearable />
        </FormItem>
  
        <FormItem label="Position Applied For" prop="position">
          <PositionSelector v-model="form.position" clearable />
        </FormItem>
  
       
        <FormItem label="Preferred Interview Date" prop="preferredInterviewDate">
  <DatePicker
    :value="form.preferredInterviewDate"
    @on-change="val => form.preferredInterviewDate = val"
    style="width: 100%;" />
</FormItem>

<FormItem label="Joining Date" prop="joiningDate">
  <DatePicker
    :value="form.joiningDate"
    @on-change="(val) => form.joiningDate = val"
    style="width: 100%;"
  />
</FormItem>
  
        <FormItem label="About Yourself & Career" prop="about">
          <Input v-model="form.about" type="textarea" :rows="4" />
        </FormItem>
  
        <FormItem>
          <Button type="primary" @click="handleSubmit">Submit</Button>
        </FormItem>
      </Form>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  import PositionSelector from './PositionSelector.vue';
  
  export default {
    components: {
      PositionSelector
    },
    data() {
      return {
        form: {
          name: '',
          lastName: '',
          email: '',
          phoneNumber: '',
          position: '',
          preferredInterviewDate: '',
          joiningDate: '',
          about: ''
        },
        rules: {
          name: [{ required: true, message: 'Please enter your name', trigger: 'blur' }],
          lastName: [{ required: true, message: 'Please enter your last name', trigger: 'blur' }],
          email: [
            { required: true, message: 'Email is required', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                if (!/@gmail\.com$/.test(value)) {
                  callback(new Error('Email must end with @gmail.com'));
                } else {
                  callback();
                }
              },
              trigger: 'blur'
            }
          ],
          phoneNumber: [
            { required: true, message: 'Phone number is required', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                if (!/^\d{10}$/.test(value)) {
                  callback(new Error('Phone number must be 10 digits'));
                } else {
                  callback();
                }
              },
              trigger: 'blur'
            }
          ],
          position: [{ required: true, message: 'Please select a position', trigger: 'change' }],
          preferredInterviewDate: [{ required: true, message: 'Please select interview date', trigger: 'change' }],
          joiningDate: [{ required: true, message: 'Please select joining date', trigger: 'change' }],
          about: [{ required: true, message: 'Please enter details about yourself', trigger: 'blur' }]
        }
      };
    },
    methods: {
      handleSubmit() {
        this.$refs.resumeForm.validate(async valid => {
          if (!valid) return;
  
          try {
            const response = await axios.post('http://localhost:3000/api/resume', this.form);
            this.$Message.success('Resume submitted successfully!');
            console.log(response.data);
  
            // Reset form
            this.form = {
              name: '',
              lastName: '',
              email: '',
              phoneNumber: '',
              position: '',
              preferredInterviewDate: '',
              joiningDate: '',
              about: ''
            };
          } catch (error) {
            console.error(error);
            this.$Message.error('Submission failed. Please try again.');
          }
        });
      },
      goBack() {
        this.$router.push({ name: 'Home' });
      }
    }
  };
  </script>
  
<!-- this.$router.push({ name: 'ResumeSearch' }); -->