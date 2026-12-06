<template>
  <v-container class="py-8" max-width="1000">
    <v-img
      alt="Tamura Super Market"
      class="mx-auto mt-n6 mb-n4"
      contain
      height="180"
      src="@/assets/Logo.png"
      width="320"
    />

    <h1 class="text-center text-headline-large text-md-display-small font-italic font-weight-bold text-teal-darken-4 mb-6">
      Join Our Team
    </h1>

    <p class="text-body-large text-center mx-auto mb-10 careers__intro">
      We are looking for positive, professional and customer-oriented people. If you embrace our company’s values
      we invite you to join our team here at Tamura Super Market.
    </p>

    <h2 class="text-center text-title-large font-weight-bold text-teal-darken-4 mb-4">
      Current Positions Available
    </h2>

    <v-row>
      <v-col
        v-for="position in positions"
        :key="position.title"
        cols="12"
        sm="6"
      >
        <v-card
          border="primary thin"
          class="h-100 pa-2 border-opacity-100"
          color="surface-variant"
          rounded="xl"
          variant="flat"
        >
          <v-card-item>
            <v-card-title class="font-weight-bold">{{ position.title }}</v-card-title>
            <v-card-subtitle>Full-Time: Waianae, Hawaii</v-card-subtitle>
          </v-card-item>

          <v-card-actions>
            <v-btn
              append-icon="mdi-chevron-right"
              color="primary"
              variant="text"
              @click="selected = position"
            >
              View Position and Apply
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <v-card
      border="primary thin"
      class="mt-8 pa-4 pa-md-6 text-center border-opacity-100"
      color="surface-variant"
      rounded="xl"
      variant="flat"
    >
      <div class="text-title-medium font-weight-bold mb-2">Submit Application &amp; Resume via email to</div>

      <v-btn
        color="primary"
        :href="`mailto:${hrEmail}`"
        prepend-icon="mdi-email-outline"
        rounded="pill"
        size="large"
        variant="flat"
      >
        {{ hrEmail }}
      </v-btn>

      <p class="text-body-large mt-6 mx-auto careers__intro">
        Once you have completed our application process, your application will be reviewed and we will contact you
        if your skills, experience and availability are consistent with our needs.
      </p>

      <p class="text-body-large mt-3">
        Thank you and we appreciate your interest in Tamura Super Market.
      </p>

      <p class="text-body-medium font-italic mt-3">
        *Minimum age requirement varies by position. Please review job descriptions*
      </p>

      <p class="text-body-medium mt-3">
        You may find a hard copy at our courtesy counter located in the front of the store.
        A printable application is also available:
      </p>

      <v-btn
        class="mt-3"
        color="primary"
        :href="applicationPdf"
        prepend-icon="mdi-file-download-outline"
        rel="noopener noreferrer"
        rounded="pill"
        size="large"
        target="_blank"
        variant="outlined"
      >
        Application
      </v-btn>
    </v-card>

    <!-- Position details and how to apply -->
    <v-dialog
      v-model="dialogOpen"
      :fullscreen="mobile"
      max-width="800"
      scrollable
    >
      <v-card v-if="selected">
        <v-toolbar color="primary" density="comfortable">
          <v-toolbar-title class="text-wrap">{{ selected.title }}</v-toolbar-title>
          <v-btn aria-label="Close" icon="mdi-close" @click="selected = null" />
        </v-toolbar>

        <v-card-text class="pa-4 pa-md-6">
          <div class="d-flex flex-wrap ga-2 mb-4">
            <v-chip color="primary" label prepend-icon="mdi-briefcase-outline">Full-Time</v-chip>
            <v-chip color="primary" label prepend-icon="mdi-cash">Starting {{ selected.pay }}</v-chip>
            <v-chip color="primary" label prepend-icon="mdi-calendar-clock-outline">{{ selected.schedule }}</v-chip>
            <v-chip v-if="selected.tbTest" color="primary" label prepend-icon="mdi-medical-bag">TB test required</v-chip>
          </div>

          <p class="text-body-medium mb-4">
            <span class="font-weight-bold">Company:</span> Tamura Super Market<br>
            <span class="font-weight-bold">Location:</span> 86-032 Farrington Highway, Waianae, HI 96792
          </p>

          <h3 class="text-title-medium font-weight-bold text-teal-darken-4">Position Summary</h3>
          <p class="text-body-large mb-4">{{ selected.summary }}</p>

          <h3 class="text-title-medium font-weight-bold text-teal-darken-4">Responsibilities</h3>

          <ul class="text-body-large ps-6 mb-4">
            <li v-for="item in selected.responsibilities" :key="item">{{ item }}</li>
          </ul>

          <h3 class="text-title-medium font-weight-bold text-teal-darken-4">What to Expect</h3>
          <p class="text-body-large mb-4">{{ selected.expect }}</p>

          <h3 class="text-title-medium font-weight-bold text-teal-darken-4">Physical and Scheduling Requirements</h3>

          <ul class="text-body-large ps-6 mb-4">
            <li v-for="item in selected.requirements" :key="item">{{ item }}</li>
          </ul>

          <h3 class="text-title-medium font-weight-bold text-teal-darken-4">Benefits</h3>

          <ul class="text-body-large ps-6 mb-4">
            <li v-for="item in benefits" :key="item">{{ item }}</li>
          </ul>

          <v-divider class="border-opacity-100 my-4" color="primary" thickness="2" />

          <h3 class="text-title-medium font-weight-bold text-teal-darken-4">How to Apply</h3>

          <p class="text-body-large mb-2">
            Complete our employment application and submit it with your resume. Apply today by emailing your
            completed application and resume to {{ hrEmail }}, using this email subject:
            <span class="font-weight-bold">{{ selected.subject }}</span>
          </p>

          <p class="text-body-medium mb-4">
            Once you have completed our application process, your application will be reviewed and we will contact
            you if your skills, experience and availability are consistent with our needs. Thank you and we
            appreciate your interest in Tamura Super Market.
          </p>

          <p class="text-body-medium font-italic mb-0">
            *Must be 18 years or older to apply*<br>
            You may find a hard copy at our courtesy counter located in the front of the store.
          </p>
        </v-card-text>

        <v-card-actions class="pa-4 flex-wrap ga-2">
          <v-btn
            color="primary"
            :href="applyLink(selected)"
            prepend-icon="mdi-email-outline"
            rounded="pill"
            variant="flat"
          >
            Apply by Email
          </v-btn>

          <v-btn
            color="primary"
            :href="applicationPdf"
            prepend-icon="mdi-file-download-outline"
            rel="noopener noreferrer"
            rounded="pill"
            target="_blank"
            variant="outlined"
          >
            Application
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
  import { computed, ref } from 'vue'
  import { useDisplay } from 'vuetify'

  const { mobile } = useDisplay()

  const hrEmail = 'hr@tamurasupermarket.com'

  // The printable application still points at the current site until the PDF is added to this project
  const applicationPdf = 'https://www.tamurasupermarket.com/_files/ugd/0657f8_206312924b6a4e25af9870dd416af674.pdf'

  // The position that is open in the popup (null = closed)
  const selected = ref(null)
  const dialogOpen = computed({
    get: () => selected.value !== null,
    set: value => {
      if (!value) selected.value = null
    },
  })

  function applyLink (position) {
    return `mailto:${hrEmail}?subject=${encodeURIComponent(position.subject)}`
  }

  // Same benefits are listed on every position
  const benefits = [
    'Employee 10% Discount',
    'On-Site Pharmacy 10% Discount',
    'Paid Vacation',
    'Medical Insurance',
    'Life Insurance',
    'Vision',
    'Dental',
    '401(K)',
  ]

  // Text from the current site's position pages
  const positions = [
    {
      title: 'Stock Supervisor',
      pay: '$18.50',
      schedule: 'Must have open availability',
      tbTest: false,
      subject: 'Stock Supervisor Application – Applicant Name',
      summary: 'The Stock Supervisor is a hands-on leadership role responsible for coordinating daily stocking operations. This position assigns work, monitors productivity and supports employee training and ensures merchandise is received, stocked, rotated, and organized according to company standards. They are a link between the stock department, buyers and store management. The Stock Supervisor helps maintain a safe, clean, efficient and customer ready store.',
      responsibilities: [
        'Lead daily workflow for stock team.',
        'Assign tasks, monitor schedules and break.',
        'Train, coach, and support new and current employees.',
        'Ensure shelves are stocked, faced, rotated, clean and accurately priced.',
        'Monitor inventory and report out-of-stock, damaged, or close-dated products.',
        'Be aware of incoming shipments and maintain an organized warehouse.',
        'Receive and rotate dairy, freezer, bread, deli cheese and specialty products.',
        'Monitor cooler and freezer temperature and report concerns promptly.',
        'Maintain cleanliness in storage areas, coolers, freezers and the sales floor.',
        'Assist customers with product location, price checks, and general questions.',
        'Enforce company safety policies and proper use of equipment.',
        'Oversee closing tasks, including cleaning, lighting, and doors.',
        'Communicate operational, attendance, safety, and performance concerns.',
      ],
      expect: 'This is a fast pace physically active position that involves working throughout the warehouse, sales floor, coolers, and freezers. The Stock Supervisor must be organized, dependable, comfortable directing a team and able to adjust priorities throughout the shift.',
      requirements: [
        'Stand and walk for the full scheduled shift.',
        'Regularly lift and carry up to 50 pounds; heavy items require assistance or approved equipment.',
        'Able to bend, squat, kneel, reach, push, and pull.',
        'Able to work in refrigerated, freezer and varying temperature environments.',
        'Operate equipment only when properly trained and authorized.',
        'Maintain schedule flexibility based on business needs.',
      ],
    },
    {
      title: 'Deli Line Cook',
      pay: '$17.50',
      schedule: 'Must have open availability',
      tbTest: true,
      subject: 'Deli Line Cook Application – Applicant Name',
      summary: 'The Deli Line Cook prepares fresh food in the pantry, fry stations and other areas of the deli kitchen. Reporting to the Chef, Sous Chef and management team; this position follows approved recipes, portion standards and presentation guidelines while maintaining a clean, organized and food safe workspace.',
      responsibilities: [
        'Set up and stock assigned kitchen stations.',
        'Prepare menu items accurately, safely and on time.',
        'Follow recipes, portion controls and presentation standard.',
        'Complete food preparation tasks, including preparing vegetables, sauces and plates.',
        'Restock ingredients and supplies throughout the shift.',
        'Work with deli runners and deli cashiers to help complete customer orders efficiently.',
        'Safely use and maintain kitchen equipment and knives after completing required training.',
        'Clean and sanitize workstations, equipment and company food safety standards.',
        'Assist with additional kitchen duties as assigned by the Chef, Sous Chef or management.',
      ],
      expect: 'This is a fast-paced, hands-on kitchen position that requires attention to detail, teamwork and the ability to manage multiple tasks. Team members work around heat, cold and may be required to remain standing for the entire shift. Schedule flexibility and occasional extended hours may be needed based on kitchen operations.',
      requirements: [
        'Ability to read, understand, and follow recipes and basic cooking instructions.',
        'Ability to communicate and work effectively with team members.',
        'Hawaii Food Handler’s Card Required',
        'Negative TB test required before beginning work.',
        'Able to bend, squat, kneel, reach, push, and pull.',
        'Ability to work in hot, cold and wet kitchen environments.',
        'Ability to occasionally move heavy ingredients, equipment or supplies weighing up to 100 pounds while following safe handling practices.',
        'Willingness to complete professional cooking, sanitation, equipment and knife handling training.',
        'Maintain department uniform, grooming, personal hygiene and sanitation standards.',
      ],
    },
    {
      title: 'Meat Clerk & Pricer',
      pay: '$17.50',
      schedule: 'Works 6 Days (6+ Hours / Day)',
      tbTest: true,
      subject: 'Meat Clerk / Meat Pricer Application – Applicant Name',
      summary: 'The Meat Clerk & Pricer prepares, packs, prices and displays meat products while maintaining high standards for quality, sanitation and customer service. This hands-on position supports daily meat department operations by receiving deliveries, rotating inventory, stocking display cases, and keeping work and storage area clean and organized.',
      responsibilities: [
        'Wrap, weigh, label and accurately price meat products.',
        'Stock and organize refrigerated and frozen display cases.',
        'Rotate products and monitor quality, sell-by dates and storage temperatures.',
        'Receive, inspect and properly store incoming meat deliveries.',
        'Keep displays attractive, full, and easy for customers to shop.',
        'Maintain clean and sanitary work areas, equipment, floor and pricing machines.',
        'Follow Health Department requirements, including proper glove use and handwashing.',
        'Monitor packing and department supplies, communicate replenishment needs.',
        'Assist customers in person and by phone with product questions and general meat information.',
        'Safely move, lift, push and pull merchandise throughout the shift.',
        'Support other department duties and special projects as assigned.',
      ],
      expect: 'This is a fast-pace, physically active position that requires strong attention to detail, time-management skills, and a commitment to food safety. Team members work in refrigerated areas, handle packaged meat products, and complete multiple responsibilities throughout the shift.',
      requirements: [
        'Stand and walk for the full scheduled shift.',
        'Regularly lift and carry up to 50 pounds; heavy items require assistance or approved equipment.',
        'Able to bend, squat, kneel, reach, push, and pull.',
        'Able to work in refrigerated, wet, humid and occasionally heated environments.',
        'Operate equipment only when properly trained and authorized.',
        'Maintain schedule flexibility based on business needs.',
        'A TB test is required for this position.',
        'Maintain department uniform, grooming, personal hygiene and sanitation standards.',
      ],
    },
    {
      title: 'Rotisserie Prep',
      pay: '$17.00',
      schedule: 'Must have open availability',
      tbTest: true,
      subject: 'Rotisserie Prep Application – Applicant Name',
      summary: 'The Rotisserie Prep. Clerk prepares, cooks, packs, labels and displays rotisserie and other hot meat products. This hands-on position also supports receiving, inventory rotation, product quality, sanitation and customer service within the meat department.',
      responsibilities: [
        'Marinate, prepare and cook chicken, pork, ribs, and other hot food items.',
        'Cut, wrap, label and prepare cooked products for sale.',
        'Stock and arrange display so products are fresh, organized, and attractive to customers.',
        'Receive, inspect, and properly store meat deliveries.',
        'Rotate products and monitor quality, sell-by dates, and storage temperatures.',
        'Track quantities of meat received and issued to the Deli Kitchen.',
        'Monitor supplies and communicate replenishment needs.',
        'Clean and sanitize tools, equipment, workstations, and surrounding areas.',
        'Follow Health Department requirements, including proper glove use and handwashing.',
        'Lift, move and rotate merchandise throughout the shift.',
        'Provide courteous customer service by phone and in person.',
        'Operate the baler and other equipment only when properly trained and authorized.',
        'Assist with additional department duties as assigned by management.',
      ],
      expect: 'This is a fast-paced, physically active food preparation position that requires strong time-management skills, attention to detail, and a commitment to food safety. Team members work in both heated and refrigerated environments.',
      requirements: [
        'Stand and remain active for the full scheduled shift.',
        'Regularly lift and carry up to 50 pounds; heavy items require assistance or approved equipment.',
        'Frequently bend, squat, kneel, reach, push, pull and perform repetitive task.',
        'Work around refrigerated areas, wet surfaces, heat and humidity.',
        'Maintain department uniform, grooming, personal hygiene and sanitation standards.',
        'Complete a required TB test.',
      ],
    },
  ]
</script>

<style scoped>
.careers__intro {
  max-width: 760px;
}
</style>
