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
      Store Policies
    </h1>

    <v-expansion-panels class="ga-2" variant="accordion">
      <v-expansion-panel
        v-for="policy in policies"
        :key="policy.title"
        bg-color="surface-variant"
        class="border border-primary border-opacity-100"
        elevation="0"
        rounded="lg"
      >
        <v-expansion-panel-title class="text-title-large text-teal-darken-4">
          {{ policy.title }}
        </v-expansion-panel-title>

        <v-expansion-panel-text>
          <template v-for="(block, i) in policy.blocks" :key="i">
            <p v-if="block.type === 'p'" class="text-body-large mb-3">{{ block.text }}</p>
            <p v-else-if="block.type === 'h'" class="text-title-medium font-weight-bold mb-2">{{ block.text }}</p>

            <ul v-else class="text-body-large ps-6 mb-3">
              <li v-for="item in block.items" :key="item">{{ item }}</li>
            </ul>
          </template>
        </v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>
  </v-container>
</template>

<script setup>
  // Text from the current site's Store Policies page
  const policies = [
    {
      title: 'Merchandise Return Policy',
      blocks: [
        { type: 'p', text: 'Tamura Super Market stands by our merchandise and it is our goal to ensure our customers are completely satisfied.' },
        { type: 'p', text: 'If your merchandise is defective, we will refund your money.' },
        { type: 'p', text: 'To obtain a refund, the merchandise must be returned within 3 days of purchase, you must submit the original receipt, and the merchandise must be in its original packaging.' },
        { type: 'p', text: 'No refunds or exchanges are permitted for perishable items.' },
        { type: 'p', text: 'Perishable items are described as but not limited to milk and dairy items, fresh and frozen fish, meats and seafood, fresh or frozen fruits and vegetables, pasta and grain products, bottled water, prepared foods from the deli and poke departments, bakery items, fresh poi, luau and ti leaves.' },
        { type: 'p', text: 'All refunds or exchanges are at the discretion of our company management.' },
        { type: 'p', text: 'All sales are final on produce merchandise marked as “Off Grade.”' },
        { type: 'p', text: 'All sales are final on alcohol and liquor merchandise.' },
      ],
    },
    {
      title: 'Prohibition for the Merchandise Sales Floor',
      blocks: [
        { type: 'p', text: 'Bags, backpacks, containers, boxes, parcels, packages, skateboards, merchandise purchased from another establishments, and items that may cause injury to another may not be brought in to the merchandise sales floor. These items must be submitted to our front-end customer service center for safe keeping. A ticket will be provided to claim the items upon leaving the store.' },
        { type: 'p', text: 'Previously purchased merchandise may not be brought back in to the merchandise sales floor. This includes items recently purchased from our deli, poke, and liquor departments.' },
        { type: 'p', text: 'For the safety of our customers and employees, children shall be supervised and well behaved while on the merchandise sales floor.' },
        { type: 'p', text: 'The consumption of any food or beverage is strictly prohibited within the store. This includes any items that were recently purchased from the store.' },
      ],
    },
    {
      title: 'Check Out Bag Policy',
      blocks: [
        { type: 'p', text: 'Tamura Super Market encourages our customers to utilize reusable cloth and paper bags in an effort to help protect our environment and to partner with us to reduce our expense. Keeping our operating cost down will assist us to keep our retail prices down for you.' },
        { type: 'p', text: 'Reusable bags brought into the store by customers must be empty and folded flat in the shopping cart before entering the merchandise sales floor. As a safety precaution, when utilizing reusable bags of any type, customers are required to bag their own groceries and merchandise.' },
        { type: 'p', text: 'In accordance with Chapter 9, Article 9 of the Revised Ordinances of Honolulu only reusable cloth, washable fabric, reusable paper or recyclable paper bags may be provided at our check out stations.' },
        { type: 'p', text: 'We are also required to charge a minimum of 15 cents per bag as provided to customers at the point of sale for the purpose transporting groceries or other merchandise.' },
        { type: 'p', text: 'Reusable cloth and washable fabric bags can be purchased at our front-end customer service center for an additional cost.' },
      ],
    },
    {
      title: 'Unattended Property',
      blocks: [
        { type: 'p', text: 'Once you have completed the purchase of your groceries and merchandise, it is your property and you should be careful not to leave them unattended.' },
        { type: 'p', text: 'Tamura Super Market will not be responsible for your groceries or merchandise after you have completed your purchase. Should you have to reenter the merchandise sales floor, please leave your groceries or merchandise with a store employee.' },
        { type: 'p', text: 'Should any unattended item be located on store property, it will be turned in and retained at our front-end customer service center. Unattended items found off store property will be turned over to the proper law enforcement agency.' },
      ],
    },
    {
      title: 'Refusal of Service',
      blocks: [
        { type: 'p', text: 'Tamura Super Market reserves the right to refuse service to anyone. Should your presence be deemed undesirable, you may be asked to leave or trespassed from our premises with the assistance of law enforcement officials.' },
        { type: 'p', text: 'Tamura Super Market prohibits loitering, soliciting, and trespassing on company property. Violators will be prosecuted.' },
      ],
    },
    {
      title: 'Coupon Acceptance Policy',
      blocks: [
        { type: 'h', text: 'Acceptable Coupons:' },
        {
          type: 'list',
          items: [
            'Manufacturer coupons (must say “Manufacturer Coupon”)',
            'Tamura Super Market Coupon Kiosk coupons',
          ],
        },
        { type: 'p', text: 'All acceptable coupons must meet all of the following requirements:' },
        {
          type: 'list',
          items: [
            'Original (not duplicated, distorted, altered, scanned or photocopied, or internet printed)',
            'Clear and legible (not blurry, altered, or not understandable)',
            'Contain a valid manufacturer’s remit address',
            'Contain a valid expiration date',
            'Has not expired',
            'Contains a barcode that scans at the register (Coupons that do not scan due to computer software issues may be accepted at the discretion of the Tamura Super Market Management)',
          ],
        },
        { type: 'h', text: 'Coupons NOT accepted:' },
        {
          type: 'list',
          items: [
            'Mobile device coupons',
            'Expired coupons',
            'Competitor coupons',
            'Internet home-printed coupons (TSM Kiosk coupons are the only printed coupons accepted)',
            'Photocopied, scanned, or otherwise duplicated coupons',
            'Coupons that appear to be distorted, blurry, or altered in any way',
            'Coupons for free products where no purchase is necessary',
            'Coupons that do not meet all the guidelines of an “Acceptable Coupon” as listed above',
          ],
        },
      ],
    },
    {
      title: 'Pets are Prohibited',
      blocks: [
        {
          type: 'list',
          items: [
            'Animals of any kind are not permitted within the store merchandise sales floor',
            'Exceptions are made for service animals in accordance with Americans with Disabilities Act (ADA) title III',
            'Service animal means any dog that is individually trained to do work or perform tasks for the benefit of an individual with a disability, including a physical, sensory, psychiatric, intellectual, or other mental disability',
            'Other species of animals, whether wild or domestic, trained or untrained, are not service animals',
            'The work or tasks performed by a service animal must be directly related to the individual\'s disability',
            'The crime deterrent effects of an animal\'s presence and the provision of emotional support, well-being, comfort, or companionship do not constitute work or tasks',
          ],
        },
      ],
    },
    {
      title: 'Motor Vehicle Parking',
      blocks: [
        { type: 'p', text: 'Customer and vendor motor vehicle parking on Tamura Super Market property is permitted only while conducting company business transactions.' },
        { type: 'p', text: 'Motor vehicles shall be properly parked within the marked parking stalls located in our designated parking areas.' },
        { type: 'p', text: 'No overnight parking is permitted.' },
        { type: 'p', text: 'Unauthorized or improperly parked motor vehicles will be towed to: Angel’s 24-Hour Towing, located at 85-1330C Waianae Valley Road, Waianae, Hawaii, 96792. Telephone number (808) 696-2832.' },
        { type: 'p', text: 'Tamura Super Market is not responsible for any claim for loss by theft or damage to any motor vehicle or any contents attached to or contained within while parked on our property.' },
      ],
    },
    {
      title: 'Bicycle & Moped Parking',
      blocks: [
        { type: 'p', text: 'Customer and vendor bicycle and moped parking on Tamura Super Market property is provided at our bicycle and moped parking rack located to the right of our main store entrance.' },
        { type: 'p', text: 'Bicycles and mopeds shall be secured to the rack utilizing an appropriate anti-theft security device.' },
        { type: 'p', text: 'Tamura Super Market is not responsible for any claim for loss by theft or damage to any bicycle or moped or any contents attached to or contained within while parked on our property.' },
      ],
    },
  ]
</script>
