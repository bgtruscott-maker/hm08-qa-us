module.exports = {
    // Inputs
    fromField: '#from',
    toField: '#to',
    phoneNumberField: '#phone',
    codeField: '#code',
    cardNumberField: '#number',
    driverMessageField: '#comment',
    blanketSwitchCheckbox: '.r-type-switch .switch-input',
    iceCreamQuantity: '.r-type-counter .counter-value',
    cardCodeField: '.card-input#code',
    // Buttons
    callATaxiButton: 'button=Call a taxi',
    supportiveButton: "//div[contains(@class,'tcard')][.//img[@alt='Supportive']]",
    phoneNumberButton: '.np-button',
    nextButton: 'button=Next',
    confirmButton: 'button=Confirm',
    paymentMethodButton: '.pp-button.filled .pp-text',
    paymentMethodCloseButton: '.payment-picker .close-button',
    linkCardButton: 'button=Link',
    addCardButton: '.pp-row.disabled',
    blanketSwitch: '.r-type-switch .slider',
    iceCreamPlusButton: '.r-type-counter .counter-plus',
    orderButton: '.smart-button',
    // Modals
    phoneNumberModal: '.modal',
    orderModal: '.order.shown',
    driverArrivalInfo: '.order-header-title',
    carSearchTitle: '.order-header-title',
    // Functions
    fillAddresses: async function(from, to) {
    const fromField = await $(this.fromField);
    await fromField.waitForDisplayed({ timeout: 30000 });
    await fromField.setValue(from);

    const toField = await $(this.toField);
    await toField.waitForDisplayed({ timeout: 30000 });
    await toField.setValue(to);
},

    prepareOrder: async function() {
        await this.fillAddresses('East 2nd Street, 601', '1300 1st St');

        const callATaxiButton = await $(this.callATaxiButton);
        await callATaxiButton.waitForDisplayed();
        await callATaxiButton.click();

        const supportiveButton = await $(this.supportiveButton);
        await supportiveButton.waitForDisplayed();
        await supportiveButton.click();
    },

    fillPhoneNumber: async function(phoneNumber) {
        const phoneNumberButton = await $(this.phoneNumberButton);
        await phoneNumberButton.waitForDisplayed();
        await phoneNumberButton.click();
        const phoneNumberModal = await $(this.phoneNumberModal);
        await phoneNumberModal.waitForDisplayed();
        const phoneNumberField = await $(this.phoneNumberField);
        await phoneNumberField.waitForDisplayed();
        await phoneNumberField.setValue(phoneNumber);
    },
    submitPhoneNumber: async function(phoneNumber) {
        await this.fillPhoneNumber(phoneNumber);
        // we are starting interception of request from the moment of method call
        await browser.setupInterceptor();
        await $(this.nextButton).click();
        // we should wait for response
        // eslint-disable-next-line wdio/no-pause
        await browser.pause(2000);
        const codeField = await $(this.codeField);
        // collect all responses
        const requests = await browser.getRequests();
        // use first response
        await expect(requests.length).toBe(1);
        const code = await requests[0].response.body.code;
        await codeField.setValue(code);
        await $(this.confirmButton).click();
    },
    addCreditCard: async function addCreditCard() {
    const paymentMethodButton = await $(this.paymentMethodButton);
    await paymentMethodButton.waitForDisplayed();
    await paymentMethodButton.click();

    const addCardButton = await $(this.addCardButton);
    await addCardButton.waitForDisplayed();
    await addCardButton.click();

    const cardNumberField = await $(this.cardNumberField);
    await cardNumberField.waitForDisplayed();
    await cardNumberField.setValue('1234567812345678');

    const cardCodeField = await $(this.cardCodeField);
    await cardCodeField.waitForDisplayed();
    await cardCodeField.setValue('357');

    await browser.keys('Tab');

    const linkCardButton = await $(this.linkCardButton);
    await linkCardButton.waitForEnabled();
    await linkCardButton.click();

    const paymentMethodCloseButton = await $(this.paymentMethodCloseButton);
    await paymentMethodCloseButton.waitForDisplayed();
    await paymentMethodCloseButton.click();
    },
    addOrderRequirements: async function() {
    const driverMessageField = await $(this.driverMessageField);
    await driverMessageField.waitForDisplayed();
    await driverMessageField.setValue('Please come on time.');

    await this.setBlanketSwitch(true);
    const blanketSwitchCheckbox = await $(this.blanketSwitchCheckbox);
    await expect(blanketSwitchCheckbox).toBeChecked();

    const iceCreamPlusButton = await $(this.iceCreamPlusButton);
    await iceCreamPlusButton.waitForDisplayed();
    await iceCreamPlusButton.click();
    await iceCreamPlusButton.click();
    },
    setBlanketSwitch: async function(shouldBeChecked) {
    const blanketSwitchCheckbox = await $(this.blanketSwitchCheckbox);
    const isChecked = await blanketSwitchCheckbox.isSelected();

    if (isChecked !== shouldBeChecked) {
        const blanketSwitch = await $(this.blanketSwitch);
        await blanketSwitch.waitForDisplayed();
        await blanketSwitch.click();
    }
},
};
