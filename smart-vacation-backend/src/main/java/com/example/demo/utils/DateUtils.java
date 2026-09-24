package com.example.demo.utils;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

/**
 * Utility methods for formatting dates.
 */
public class DateUtils {

    private static final DateTimeFormatter FORMATTER = DateTimeFormatter.ofPattern("dd MMM yyyy");

    public static String format(LocalDate date) {
        if (date == null) return "";
        return date.format(FORMATTER);
    }
}
