package com.salesforce.tests;

import com.salesforce.base.BaseTest;
import com.salesforce.pages.LoginPage;
import org.testng.Assert;
import org.testng.annotations.Test;

public class ValidLoginTest extends BaseTest {

    @Test
    public void verifyValidLogin() throws Exception {
        LoginPage page = new LoginPage(driver);
        page.enterUsername("validuser@example.com");
        page.enterPassword("Valid@1234");
        page.clickLoginAction();
        String currentUrl = driver.getCurrentUrl();
        Assert.assertTrue(currentUrl.contains("salesforce"));
    }
}
