<template>
  <Select
    v-model="selected"
    placeholder="Select a position"
    clearable
    @on-change="handleChange"
    style="width: 100%;"
  >
    <Option value="Frontend Developer">Frontend Developer</Option>
    <Option value="Backend Developer">Backend Developer</Option>
    <Option value="Full Stack Developer">Full Stack Developer</Option>
    <Option value="UI/UX Designer">UI/UX Designer</Option>
  </Select>
</template>

<script>
export default {
//   props: {
//     value: String // allows v-model binding from parent
//   },
    props :['value'], //props can not change value i.e. will have to store in local variable
  data() {
    return {
      selected: this.value
    };
  },
//   watch: {
//     value(newVal) {
//       this.selected = newVal;
//     }
//   },
  methods: {
    handleChange(newValue) {
        console.log('newvalue', newValue)
      this.$emit('input', newValue); // v-model works via this event
    }
  }
};
</script>
