const page = require('../../page');
const helper = require('../../helper');

describe('Order a taxi', () => {

    it('should enter the From and To addresses', async () => {
        await browser.url('/');
        await page.fillAddresses('East 2nd Street, 601', '1300 1st St');
        const fromField = await $(page.fromField);
        const toField = await $(page.toField);
        const fromFieldText = await fromField.getValue();
        await expect(fromFieldText).toBe('East 2nd Street, 601');
        const toFieldText = await toField.getValue();
        await expect(toFieldText).toBe('1300 1st St');
        });

    it('should select the supportive plan', async () => {
        await browser.url('/');
        await page.prepareOrder();
        const supportiveButton = await $(page.supportiveButton);
        const supportiveButtonClass = await supportiveButton.getAttribute('class');
        await expect(supportiveButtonClass).toContain('active');
        });

    it('should fill in the phone number', async () => {
        await browser.url('/');
        await page.prepareOrder();
        const phoneNumber = helper.getPhoneNumber("+1");
        await page.submitPhoneNumber(phoneNumber);
        await expect(await helper.getElementByText(phoneNumber)).toBeExisting();
    });

    it('should add a credit card', async () => {
        await browser.url('/');
        await page.prepareOrder();

        const phoneNumber = helper.getPhoneNumber("+1");
        await page.submitPhoneNumber(phoneNumber);
        await expect(await helper.getElementByText(phoneNumber)).toBeExisting();

        await page.addCreditCard();
    });

    it('should write a message for the driver', async () => {
        await browser.url('/');
        await page.prepareOrder();

        const phoneNumber = helper.getPhoneNumber("+1");
        await page.submitPhoneNumber(phoneNumber);

        const driverMessageField = await $(page.driverMessageField);
        await driverMessageField.waitForDisplayed();
        await driverMessageField.setValue('Please come on time.');
    });

    it('should order a blanket and handkerchiefs', async () => {
    await browser.url('/');
    await page.prepareOrder();

    const phoneNumber = helper.getPhoneNumber("+1");
    await page.submitPhoneNumber(phoneNumber);

    await page.setBlanketSwitch(true);

    const blanketSwitchCheckbox = await $(page.blanketSwitchCheckbox);
    await expect(blanketSwitchCheckbox).toBeChecked();
    });

    it('should order two ice creams', async () => {
    await browser.url('/');
    await page.prepareOrder();

    const phoneNumber = helper.getPhoneNumber("+1");
    await page.submitPhoneNumber(phoneNumber);

    await page.setBlanketSwitch(false);

    const blanketSwitchCheckbox = await $(page.blanketSwitchCheckbox);
    await expect(blanketSwitchCheckbox).not.toBeChecked();

    const iceCreamPlusButton = await $(page.iceCreamPlusButton);
    await iceCreamPlusButton.waitForDisplayed();
    await iceCreamPlusButton.click();
    await iceCreamPlusButton.click();

    const iceCreamQuantity = await $(page.iceCreamQuantity);
    const quantityText = await iceCreamQuantity.getText();
    await expect(quantityText).toBe('2');
    });

    it('should display the car search modal', async () => {
        await browser.url('/');
        await page.prepareOrder();

        const phoneNumber = helper.getPhoneNumber("+1");
        await page.submitPhoneNumber(phoneNumber);

        await page.addCreditCard();

        await page.addOrderRequirements();

        const orderButton = await $(page.orderButton);
        await orderButton.waitForDisplayed();
        await orderButton.click();
        const orderModal = await $(page.orderModal);
        await orderModal.waitForDisplayed();
        const carSearchTitle = await $(page.carSearchTitle);
        await carSearchTitle.waitForDisplayed();
        const carSearchText = await carSearchTitle.getText();
        await expect(carSearchText).toBe('Car search');
    });

    it('should display the driver arrival information', async () => {
        await browser.url('/');
        await page.prepareOrder();

        const phoneNumber = helper.getPhoneNumber("+1");
        await page.submitPhoneNumber(phoneNumber);

        await page.addCreditCard();

        await page.addOrderRequirements();

        const orderButton = await $(page.orderButton);
        await orderButton.waitForDisplayed();
        await orderButton.click();

        const driverArrivalInfo = await $(page.driverArrivalInfo);
        await expect(driverArrivalInfo).toHaveTextContaining(
            'The driver will arrive in',
            { wait: 60000 }
        );
    });

});


