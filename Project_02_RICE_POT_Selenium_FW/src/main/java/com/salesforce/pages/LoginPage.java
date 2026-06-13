package com.salesforce.pages;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import java.time.Duration;

public class LoginPage {

    private final WebDriverWait wait;

    @FindBy(xpath = "//input[@id='username']")
    private WebElement usernameInput;

    @FindBy(xpath = "//input[@id='password']")
    private WebElement passwordInput;

    @FindBy(xpath = "//input[@id='Login']")
    private WebElement loginButton;

    @FindBy(xpath = "//div[@id='error']")
    private WebElement loginErrorMessage;

    public LoginPage(WebDriver driver) {
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(20));
        PageFactory.initElements(driver, this);
    }

    public void enterUsername(String userStr) throws Exception {
        try {
            wait.until(ExpectedConditions.visibilityOf(usernameInput)).clear();
            usernameInput.sendKeys(userStr);
        } catch (Exception e) {
            throw new Exception("Failed to enter username: " + e.getMessage());
        }
    }

    public void enterPassword(String passStr) throws Exception {
        try {
            wait.until(ExpectedConditions.visibilityOf(passwordInput)).clear();
            passwordInput.sendKeys(passStr);
        } catch (Exception e) {
            throw new Exception("Failed to enter password: " + e.getMessage());
        }
    }

    public void clickLoginAction() throws Exception {
        try {
            wait.until(ExpectedConditions.elementToBeClickable(loginButton)).click();
        } catch (Exception e) {
            throw new Exception("Failed to click login button: " + e.getMessage());
        }
    }

    public String getLoginErrorMessage() throws Exception {
        try {
            return wait.until(ExpectedConditions.visibilityOf(loginErrorMessage)).getText();
        } catch (Exception e) {
            throw new Exception("Failed to retrieve error message: " + e.getMessage());
        }
    }
}
