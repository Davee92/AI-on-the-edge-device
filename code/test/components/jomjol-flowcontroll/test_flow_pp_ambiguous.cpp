#include "test_flow_postrocess_helper.h"

static void setMaxRate(UnderTestPost* _underTestPost, float _maxRate) {
    std::vector<NumberPost*>* NUMBERS = _underTestPost->GetNumbers();
    for (int _n = 0; _n < (*NUMBERS).size(); ++_n) {
        (*NUMBERS)[_n]->useMaxRateValue = true;
        (*NUMBERS)[_n]->MaxRateValue = _maxRate;
        (*NUMBERS)[_n]->MaxRateType = AbsoluteChange;
    }
}

/**
 * Third digit "6" recognized as 5.6 while the following digit (7.0) is not rolling:
 * getReadout() truncates it to 5, the value drops below the previous value.
 */
void test_doFlowPP_AmbiguousDigit() {
    std::vector<float> digits = { 0.0, 0.0, 5.6, 7.0, 0.4 };
    std::vector<float> analogs = { 9.8, 8.3, 3.2, 2.1 };

    // Implausible reading, one alternative fits: corrected
    UnderTestPost* underTestPost = init_do_flow(analogs, digits, DoubleHyprid10, false, false, 0);
    setAllowNegatives(underTestPost, false);
    setPreValue(underTestPost, 670.90);
    setMaxRate(underTestPost, 0.5);
    std::string result = process_doFlow(underTestPost);
    TEST_ASSERT_EQUAL_STRING("no error", underTestPost->getReadoutError().c_str());
    TEST_ASSERT_EQUAL_STRING("670.9832", result.c_str());
    delete underTestPost;

    // No max rate check: no upper bound, so no correction
    underTestPost = init_do_flow(analogs, digits, DoubleHyprid10, false, false, 0);
    setAllowNegatives(underTestPost, false);
    setPreValue(underTestPost, 670.90);
    result = process_doFlow(underTestPost);
    TEST_ASSERT_EQUAL_STRING("", result.c_str());
    delete underTestPost;

    // Corrected value exceeds the max rate: no correction
    underTestPost = init_do_flow(analogs, digits, DoubleHyprid10, false, false, 0);
    setAllowNegatives(underTestPost, false);
    setPreValue(underTestPost, 669.62);
    setMaxRate(underTestPost, 0.05);
    result = process_doFlow(underTestPost);
    TEST_ASSERT_EQUAL_STRING("", result.c_str());
    delete underTestPost;

    // Digit read cleanly as 5.0 instead of 6 (dark mark next to it): previous value's digit is used
    {
        std::vector<float> digits2 = { 10.0, 10.0, 5.0, 7.0, 0.9 };
        std::vector<float> analogs2 = { 2.0, 0.3, 6.0, 4.6 };
        underTestPost = init_do_flow(analogs2, digits2, DoubleHyprid10, false, false, 0);
        setAllowNegatives(underTestPost, false);
        setPreValue(underTestPost, 671.2021);
        setMaxRate(underTestPost, 0.1);
        result = process_doFlow(underTestPost);
        TEST_ASSERT_EQUAL_STRING("no error", underTestPost->getReadoutError().c_str());
        TEST_ASSERT_EQUAL_STRING("671.2064", result.c_str());
        delete underTestPost;
    }

    // Reading already plausible: left as it is
    underTestPost = init_do_flow(analogs, digits, DoubleHyprid10, false, false, 0);
    setAllowNegatives(underTestPost, false);
    setPreValue(underTestPost, 570.90);
    setMaxRate(underTestPost, 0.5);
    result = process_doFlow(underTestPost);
    TEST_ASSERT_EQUAL_STRING("no error", underTestPost->getReadoutError().c_str());
    TEST_ASSERT_EQUAL_STRING("570.9832", result.c_str());
    delete underTestPost;
}
