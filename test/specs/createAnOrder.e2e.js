const page = require('../../page');
const helper = require('../../helper');

describe('Enter addresses', () => {  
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
    });

    
describe('Selecting Supportive plan', () => {  
    it('should select the supportive plan', async () => {
        const callATaxiButton = await $(page.callATaxiButton);
        await callATaxiButton.waitForDisplayed();
        await callATaxiButton.click();
        const supportiveButton = await $(page.supportiveButton);
        await supportiveButton.waitForDisplayed();
        await supportiveButton.click();
        const supportiveButtonClass = await supportiveButton.getAttribute('class'); 
        await expect(supportiveButtonClass).toContain('active');
        });
});
       
describe('Filling in the phone number', () => {  
    it('should fill in the phone number', async () => {
        const phoneNumber = helper.getPhoneNumber("+1");
        await page.submitPhoneNumber(phoneNumber);
        await expect(await helper.getElementByText(phoneNumber)).toBeExisting();
    });
});

describe('Adding a credit card', () => {  
    it('should add a credit card', async () => {
        const paymentMethodButton  = await $(page.paymentMethodButton);
        await paymentMethodButton.waitForDisplayed();
        await paymentMethodButton.click();
        const addCardButton = await $(page.addCardButton);
        await addCardButton.waitForDisplayed();
        await addCardButton.click();
        const cardNumberField = await $(page.cardNumberField);
        await cardNumberField.waitForDisplayed();
        await cardNumberField.setValue('1234567812345678');
        const cardCodeField = await $(page.cardCodeField);
        await cardCodeField.waitForDisplayed();
        await cardCodeField.setValue('357');
        await browser.keys('Tab');
        const linkCardButton = await $(page.linkCardButton);
        await linkCardButton.waitForEnabled();
        await linkCardButton.click();
        const paymentMethodCloseButton = await $(page.paymentMethodCloseButton);
        await paymentMethodCloseButton.waitForDisplayed();
        await paymentMethodCloseButton.click();
    });
});


describe('Writing a driver message', () => {  
    it('should write a message for the driver', async () => {
        const driverMessageField = await $(page.driverMessageField);
        await driverMessageField.waitForDisplayed();
        await driverMessageField.setValue('Please come on time.');
    });
});

describe('Ordering a blanket and handkerchiefs', () => {  
    it('should order a blanket and handkerchiefs', async () => {
        const blanketSwitch = await $(page.blanketSwitch);
        await blanketSwitch.waitForDisplayed();
        await blanketSwitch.click();
        const blanketSwitchCheckbox = await $(page.blanketSwitchCheckbox);
        await expect(blanketSwitchCheckbox).toBeChecked();
    });
});

describe('Ordering two ice creams', () => {  
    it('should order two ice creams', async () => {
        const iceCreamPlusButton = await $(page.iceCreamPlusButton);
        await iceCreamPlusButton.waitForDisplayed();
        await iceCreamPlusButton.click();
        await iceCreamPlusButton.click();
        const iceCreamQuantity = await $(page.iceCreamQuantity);
        const quantityText = await iceCreamQuantity.getText();
        await expect(quantityText).toBe('2');
    });
});

describe('Car search modal appears', () => {  
    it('should display the car search modal', async () => {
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
});


describe('Driver arrival information appears', () => {  
    it('should display the driver arrival information', async () => {
        const driverArrivalInfo = await $(page.driverArrivalInfo);
        await expect(driverArrivalInfo).toHaveTextContaining(
            'The driver will arrive in',
            { wait: 60000 }
        );
    });
});



