<script lang="ts">
    import Popup from "$lib/components/Popup.svelte";
    import LinkWithIcon from "$lib/components/LinkWithIcon.svelte";

    import UserIcon from "$lib/components/icons/User.svelte";
    import SettingsIcon from "$lib/components/icons/Settings.svelte";
    import LogoutIcon from "$lib/components/icons/Logout.svelte";

    import { slide } from "svelte/transition";
    import { enhance } from "$app/forms";

    import type { IgnoreItem } from "$lib/utils/handlers";

    let {
        show = $bindable(false),
        ignoreItemsClick,
    }: {
        show: boolean;
        ignoreItemsClick: IgnoreItem[];
    } = $props();
</script>

{#if show}
    <Popup
        componentClass="account-dropdown z-100"
        animationDuration={50}
        inTransition={slide}
        inParams={{ duration: 50, axis: "y" }}
        outTransition={slide}
        outParams={{ duration: 50, axis: "y" }}
        onclose={() => show = false}
        ignoreItemsClick={ignoreItemsClick}
    >
        <div class="triangle"></div>
        <div class="account_btn mt-2">
            <UserIcon width="45" height="45" />
        </div>
        <span class="separator bg-[var(--color-action-border)] max-w-[90%]"></span>
        <div class="flex flex-col w-full h-fit text-2xl pb-2">
            <LinkWithIcon
                link="/account"
                text="Account"
                icon={SettingsIcon}
                componentClass="link-with-icon link gap-6 h-fit"
                onclick={() => show = false}
            />
            <form
                method="POST"
                action="/?/logout"
                use:enhance
            >
                <LinkWithIcon
                    componentClass="link-with-icon link gap-6 h-fit text-[var(--color-status-danger)]"
                    icon={LogoutIcon}
                    text="Logout"
                />
            </form>
        </div>
    </Popup>
{/if}
