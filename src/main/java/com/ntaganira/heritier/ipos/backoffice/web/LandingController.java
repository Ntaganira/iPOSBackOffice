package com.ntaganira.heritier.ipos.backoffice.web;

/**
 * <pre>
 * - Project   : iPOS - Point of Sale, Stock and Back-Office
 * - Package   : com.ntaganira.heritier.ipos.backoffice.web
 * - File      : LandingController.java
 * - Date      : 2026. 12. 27.
 * - User      : Heritier NTAGANIRA
 * - Desc      : Web controller for the public landing, setup and support pages.
 * </pre>
 */

import com.google.zxing.BarcodeFormat;
import com.google.zxing.EncodeHintType;
import com.google.zxing.WriterException;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;
import com.google.zxing.qrcode.decoder.ErrorCorrectionLevel;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.Map;

@Controller
public class LandingController {

    @GetMapping({"/", "/index"})
    public String landing(HttpServletRequest request, Model model) {
        String loginUrl = ServletUriComponentsBuilder.fromRequestUri(request)
                .replacePath(request.getContextPath() + "/login")
                .replaceQuery(null)
                .build()
                .toUriString();
        model.addAttribute("loginQr", qrDataUri(loginUrl));
        return "index";
    }

    @GetMapping("/setup")
    public String setup() {
        return "setup";
    }

    @GetMapping("/support")
    public String support() {
        return "support";
    }

    private String qrDataUri(String text) {
        try {
            BitMatrix matrix = new QRCodeWriter().encode(
                    text,
                    BarcodeFormat.QR_CODE,
                    37,
                    37,
                    Map.of(
                            EncodeHintType.MARGIN, 2,
                            EncodeHintType.ERROR_CORRECTION, ErrorCorrectionLevel.M
                    )
            );
            int width = matrix.getWidth();
            int height = matrix.getHeight();
            StringBuilder path = new StringBuilder();
            for (int y = 0; y < height; y++) {
                for (int x = 0; x < width; x++) {
                    if (matrix.get(x, y)) {
                        path.append('M').append(x).append(',').append(y).append("h1v1h-1z");
                    }
                }
            }
            String svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 " + width + ' ' + height
                    + "\" shape-rendering=\"crispEdges\" role=\"img\" aria-label=\"QR code to open the web app\">"
                    + "<rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/>"
                    + "<path fill=\"#11244c\" d=\"" + path + "\"/></svg>";
            return "data:image/svg+xml;base64,"
                    + Base64.getEncoder().encodeToString(svg.getBytes(StandardCharsets.UTF_8));
        } catch (WriterException exception) {
            throw new IllegalStateException("Unable to generate the landing page QR code", exception);
        }
    }
}
