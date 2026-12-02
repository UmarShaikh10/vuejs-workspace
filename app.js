const options = {
  data() {
    return {
      appName: "Hello Vue!",
      id: "h3Id",
      attr: "class",
      cls: "cross",
      dynamicHtml: "<h3>Dynamic HTML</h3>",
      counter: 0,
      showName: false,
      user: 0,
      cart: ["Apple", "Banana", "Mango", "Orange"],
      person: {
        name: "Umar",
        age: 20,
        gender: "Male",
      },
      newItem: "",
      fruits: [],
      num: 1,
      a: 0,
      b: 0,
    };
  },
  computed: {
    total() {
      return this.a + this.b;
    },
  },
  watch: {
    // a:function() {
    //   console.log('A changed');
    // },
    a: {
      handler: function () {
        console.log("A changed");
      },
      deep: true,
    },

    b(lastValue, newValue) {
      console.log("B changed from " + newValue + " to " + lastValue);
    },
  },
  created() {
    console.log("Created");
  },
  mounted() {
    console.log("Mounted");
  },
  updated() {
    console.log("Updated");
  },
  unmounted() {
    console.log("Unmounted");
  },
  methods: {
    increment() {
      this.counter++;
    },
    showDate() {
      const data = new Date();
      return data.toUTCString();
    },
    addToCart() {
      this.cart.push("x");
    },
    Multiply(m, event) {
      this.num = this.num * m;
      console.log(event);
    },
  },
};

const app = Vue.createApp(options);
const vm = app.mount("#app");
