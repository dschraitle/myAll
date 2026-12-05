#include <pebble.h>

int main(void) {
  Window *w = window_create();
  window_stack_push(w, true);

  ModdableCreationRecord creation = {
    .recordSize = sizeof(creation),
#ifdef PBL_DEBUG
    .flags = kModdableCreationFlagDebug,
#endif
    .fxBuildFFI = fxBuildFFI
  };
  moddable_createMachine(&creation);
  window_destroy(w);

  return 0;
}
