#import <Foundation/Foundation.h>
#import <ScreenCaptureKit/ScreenCaptureKit.h>
#import <ImageIO/ImageIO.h>
#import <CoreGraphics/CoreGraphics.h>
#include <stdlib.h>
#include <string.h>
#include <stdio.h>
#include <math.h>
#include <unistd.h>

// Capture in the owning application process so macOS uses the application's
// existing Screen Recording permission. The caller runs this off the UI thread.
int opendive_capture_display(uint32_t displayId, uint32_t maxEdge,
                            void **bytes, size_t *length,
                            char *message, size_t messageSize) {
    *bytes = NULL;
    *length = 0;
    if (@available(macOS 14.0, *)) {
        @autoreleasepool {
            dispatch_semaphore_t finished = dispatch_semaphore_create(0);
            __block NSData *result = nil;
            __block NSString *failure = nil;
            pid_t owner = getpid();
            [SCShareableContent getShareableContentExcludingDesktopWindows:NO
                onScreenWindowsOnly:YES completionHandler:^(SCShareableContent *content, NSError *error) {
                if (!content || error) {
                    failure = error.localizedDescription ?: @"Screen access is unavailable.";
                    dispatch_semaphore_signal(finished);
                    return;
                }
                SCDisplay *display = nil;
                for (SCDisplay *candidate in content.displays) {
                    if (candidate.displayID == displayId) { display = candidate; break; }
                }
                if (!display) {
                    failure = @"The selected display is no longer available.";
                    dispatch_semaphore_signal(finished);
                    return;
                }
                NSMutableArray<SCRunningApplication *> *excluded = [NSMutableArray array];
                for (SCRunningApplication *application in content.applications) {
                    if (application.processID == owner) [excluded addObject:application];
                }
                SCContentFilter *filter = [[SCContentFilter alloc] initWithDisplay:display
                    excludingApplications:excluded exceptingWindows:@[]];
                SCStreamConfiguration *configuration = [SCStreamConfiguration new];
                size_t width = CGDisplayPixelsWide(displayId);
                size_t height = CGDisplayPixelsHigh(displayId);
                if (!width || !height) {
                    failure = @"The selected display is no longer available.";
                    dispatch_semaphore_signal(finished);
                    return;
                }
                double scale = maxEdge ? fmin(1.0, (double)maxEdge / MAX(width, height)) : 1.0;
                configuration.width = MAX(1, (size_t)llround(width * scale));
                configuration.height = MAX(1, (size_t)llround(height * scale));
                configuration.showsCursor = NO;
                configuration.capturesAudio = NO;
                [SCScreenshotManager captureImageWithFilter:filter configuration:configuration
                    completionHandler:^(CGImageRef image, NSError *captureError) {
                    if (!image || captureError) {
                        failure = captureError.localizedDescription ?: @"No screen image from the desktop.";
                    } else {
                        NSMutableData *data = [NSMutableData data];
                        CGImageDestinationRef destination = CGImageDestinationCreateWithData(
                            (__bridge CFMutableDataRef)data, CFSTR("public.png"), 1, NULL);
                        if (destination) {
                            CGImageDestinationAddImage(destination, image, NULL);
                            if (CGImageDestinationFinalize(destination)) result = data;
                            CFRelease(destination);
                        }
                        if (!result) failure = @"Could not encode the screen image.";
                    }
                    dispatch_semaphore_signal(finished);
                }];
            }];
            // The callbacks retain their own storage and never access the
            // caller's pointers after a timeout.
            if (dispatch_semaphore_wait(finished, dispatch_time(DISPATCH_TIME_NOW, 8 * NSEC_PER_SEC))) {
                snprintf(message, messageSize, "%s", "Screen capture timed out.");
                return 1;
            }
            if (!result.length) {
                snprintf(message, messageSize, "%s", (failure ?: @"Screen capture failed.").UTF8String);
                return 1;
            }
            void *buffer = malloc(result.length);
            if (!buffer) {
                snprintf(message, messageSize, "%s", "Could not allocate the screen image.");
                return 1;
            }
            memcpy(buffer, result.bytes, result.length);
            *bytes = buffer;
            *length = result.length;
            return 0;
        }
    }
    snprintf(message, messageSize, "%s", "Native screen capture requires macOS 14 or later.");
    return 1;
}

void opendive_free_screen_image(void *bytes) { free(bytes); }
