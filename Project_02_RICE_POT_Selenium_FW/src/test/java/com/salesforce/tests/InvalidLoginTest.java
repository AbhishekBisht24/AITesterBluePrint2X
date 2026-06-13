package com.salesforce.tests;

import com.salesforce.base.BaseTest;
import com.salesforce.pages.LoginPage;
import org.testng.Assert;
import org.testng.annotations.Test;

public class InvalidLoginTest extends BaseTest {

    @Test
    public void verifyInvalidLogin() throws Exception {
        LoginPage page = new LoginPage(driver);
        page.enterUsername("incorrectuser@example.com");
        page.enterPassword("WrongPass@123");
        page.clickLoginAction();
        String errorMsg = page.getLoginErrorMessage();
        Assert.assertEquals(errorMsg, "Error: Please check your username and password. If you still can't log in, contact your Salesforce administrator.");
    }
}
