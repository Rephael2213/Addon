import { world } from "@minecraft/server";
import { MessageFormData } from "@minecraft/server-ui";

world.beforeEvents.chatSend.subscribe(ev => {
  if (ev.message === "!test") {
    ev.cancel = true;

    const form = new MessageFormData()
      .title("UI Test")
      .body("Kalau ini muncul, berarti UI API jalan")
      .button1("OK")
      .button2("Cancel");

    form.show(ev.sender).then(() => {
      ev.sender.sendMessage("§aForm berhasil ditampilkan!");
    });
  }
});