package com.exploremusic.service.config;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * Forwards client-side routes (e.g. /genre/rock) to the bundled SPA entry point so that
 * a browser refresh on a deep link serves index.html instead of a 404.
 * Only single-segment paths without a dot and /genre/{id} are matched, so /api/** and
 * static assets (which contain dots) are handled by their own handlers.
 */
@Controller
public class SpaForwardController {

    @GetMapping({"/{path:[^\\.]*}", "/genre/{genreId}"})
    public String forwardToIndex() {
        return "forward:/index.html";
    }
}
