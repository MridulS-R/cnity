require "test_helper"

class PagesControllerTest < ActionDispatch::IntegrationTest
  test "should get home" do
    get pages_home_url
    assert_response :success
  end

  test "should get services" do
    get pages_services_url
    assert_response :success
  end

  test "should get datasets" do
    get pages_datasets_url
    assert_response :success
  end

  test "should get how_it_works" do
    get pages_how_it_works_url
    assert_response :success
  end

  test "should get security" do
    get pages_security_url
    assert_response :success
  end

  test "should get pricing" do
    get pages_pricing_url
    assert_response :success
  end

  test "should get contact" do
    get pages_contact_url
    assert_response :success
  end
end
